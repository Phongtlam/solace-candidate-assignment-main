"use client";

import { useGetAdvocates } from "@/hooks/advocates";
import { Advocate, Specialty } from "@/schemas/advocate";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import {
  AlertCircle,
  ChevronLeftIcon,
  ChevronRightIcon,
  Clock,
  FilterIcon,
  GraduationCap,
  Loader2,
  MapPin,
  Search,
  Users,
  XIcon
} from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "../lib/utils";
import { PhoneNumber } from "./PhoneNumber";
import { Specialties } from "./Specialties";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface AdvocatesTableProps {
  initialQuery?: string;
}

const columns: ColumnDef<Advocate>[] = [
  {
    id: "firstName",
    header: "First Name",
    accessorKey: "firstName",
  },
  {
    id: "lastName",
    header: "Last Name",
    accessorKey: "lastName",
  },
  {
    id: "city",
    header: "City",
    accessorKey: "city",
  },
  {
    id: "degree",
    header: "Degree",
    accessorKey: "degree",
  },
  {
    id: "specialties",
    header: "Specialties",
    accessorKey: "specialties",
    cell: ({ row }) => {
      const specialties = row.getValue("specialties") as Specialty[];
      return <Specialties specialties={specialties} />;
    },
  },
  {
    id: "yearsOfExperience",
    header: "Years of Experience",
    accessorKey: "yearsOfExperience",
  },
  {
    id: "phoneNumber",
    header: "Phone Number",
    accessorKey: "phoneNumber",
    cell: ({ row }) => {
      const phoneNumber = row.getValue("phoneNumber") as number;
      if (!phoneNumber) return <span className="text-gray-400">N/A</span>;

      return <PhoneNumber phoneNumber={phoneNumber} />;
    },
  },
];

const advancedFilters = [
  { id: "firstName", label: "First Name", icon: Users },
  { id: "lastName", label: "Last Name", icon: Users },
  { id: "city", label: "City", icon: MapPin },
  { id: "degree", label: "Degree", icon: GraduationCap },
  { id: "specialties", label: "Specialties", icon: Users },
  {
    id: "yearsOfExperience",
    label: "Years of Experience",
    icon: Clock,
  },
];

export function AdvocatesTable({ initialQuery = "" }: AdvocatesTableProps) {
  const [globalFilter, setGlobalFilter] = useState(initialQuery);
  const [showExtraFilters, setShowExtraFilters] = useState(false);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([]);

  const { data: advocates, isLoading, isError } = useGetAdvocates();
  const totalCount = advocates?.length || 0;

  const table = useReactTable({
    data: advocates || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: (row, columnId, filterValue) => {
      const searchValue = filterValue.toLowerCase();
      const advocate = row.original as Advocate;

      if (!searchValue.trim()) return true;

      const searchTerms = searchValue
        .split(" ")
        .filter((term: string) => term.trim().length > 0);

      const searchableFields = [
        advocate.firstName,
        advocate.lastName,
        advocate.city,
        advocate.degree,
        advocate.yearsOfExperience?.toString(),
        advocate.phoneNumber?.toString(),
      ];

      return searchTerms.every((term: string) => {
        if (
          searchableFields.some(field => field?.toLowerCase().includes(term))
        ) {
          return true;
        }

        if (
          advocate.specialties?.some(specialty =>
            specialty.toLowerCase().includes(term)
          )
        ) {
          return true;
        }

        return false;
      });
    },
    state: {
      globalFilter,
      columnFilters,
      sorting,
    },
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
  });

  const rows = table.getRowModel().rows || [];

  const handleClearFilters = useCallback(() => {
    setColumnFilters([]);
    setGlobalFilter("");
  }, []);

  if (isError) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
          <h3 className="text-lg font-semibold text-gray-900">
            Something went wrong
          </h3>
          <p className="text-gray-600 max-w-md">
            We&apos;re having trouble loading the mental health professionals.
            Please try again later.
          </p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="space-y-6">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search by name, city, specialties, or any field..."
                value={globalFilter}
                onChange={e => setGlobalFilter(e.target.value)}
                className="pl-12 h-14 text-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 shadow-sm"
                aria-label="Search mental health professionals"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowExtraFilters(prev => !prev)}
              className="border-gray-300 hover:bg-gray-50 px-4 h-14"
              aria-label={
                showExtraFilters
                  ? "Hide advanced filters"
                  : "Show advanced filters"
              }
            >
              {showExtraFilters ? (
                <XIcon className="h-5 w-5" />
              ) : (
                <FilterIcon className="h-5 w-5" />
              )}
              <span className="hidden sm:inline ml-2">
                {showExtraFilters ? "Hide Filters" : "Advanced Filters"}
              </span>
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleClearFilters}
                className="border-gray-300 hover:bg-gray-50 text-gray-700"
                disabled={!globalFilter && columnFilters.length === 0}
              >
                Clear All Filters
              </Button>
              {isLoading && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Searching...
                </div>
              )}
            </div>
            <div className="text-sm text-gray-600">
              {isLoading ? (
                <span>Loading...</span>
              ) : (
                <span>
                  Showing {rows.length} of {totalCount} professionals
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {showExtraFilters && (
        <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Advanced Filters
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {advancedFilters.map(option => {
              const IconComponent = option.icon;
              return (
                <div key={option.id} className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <IconComponent className="h-4 w-4 text-gray-500" />
                    {option.label}
                  </label>
                  <Input
                    placeholder={`Search by ${option.label.toLowerCase()}`}
                    value={
                      (columnFilters.find(filter => filter.id === option.id)
                        ?.value as string) || ""
                    }
                    onChange={e => {
                      const newValue = e.target.value;
                      setColumnFilters(prevFilters => {
                        const otherFilters = prevFilters.filter(
                          filter => filter.id !== option.id
                        );
                        if (newValue.trim()) {
                          return [
                            ...otherFilters,
                            { id: option.id, value: newValue },
                          ];
                        }
                        return otherFilters;
                      });
                    }}
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="min-h-[400px] flex items-center justify-center">
            <div className="text-center space-y-4">
              <Loader2 className="h-12 w-12 text-blue-500 animate-spin mx-auto" />
              <p className="text-gray-600">
                Finding mental health professionals...
              </p>
            </div>
          </div>
        ) : rows.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map(headerGroup => (
                  <TableRow
                    key={headerGroup.id}
                    className="bg-gray-50 hover:bg-gray-50"
                  >
                    {headerGroup.headers.map(header => (
                      <TableHead
                        key={header.id}
                        className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b border-gray-200"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {rows.map((row, index) => (
                  <TableRow
                    key={row.id}
                    className={cn(
                      "hover:bg-blue-50 transition-colors duration-150",
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    )}
                  >
                    {row.getVisibleCells().map(cell => (
                      <TableCell
                        key={cell.id}
                        className="px-6 py-4 border-b border-gray-100"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="min-h-[400px] flex items-center justify-center">
            <div className="text-center space-y-4">
              <Users className="h-16 w-16 text-gray-300 mx-auto" />
              <h3 className="text-lg font-medium text-gray-900">
                {totalCount === 0
                  ? "No mental health professionals found"
                  : "No results match your search"}
              </h3>
              <p className="text-gray-600 max-w-md">
                {totalCount === 0
                  ? "We're working on adding more professionals to our network."
                  : "Try adjusting your search terms or filters to find what you're looking for."}
              </p>
              {totalCount > 0 && (
                <Button onClick={handleClearFilters} variant="outline">
                  Clear Search
                </Button>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border-t border-gray-100 bg-gray-50/30">
          <div className="flex items-center gap-3">
            <Select
              value={table.getState().pagination.pageSize.toString()}
              onValueChange={value => {
                table.setPageSize(Number(value));
              }}
            >
              <SelectTrigger className="w-20">
                <SelectValue placeholder="10" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="15">15</SelectItem>
              </SelectContent>
            </Select>

            <span className="text-sm text-gray-600 font-medium">
              items per page
            </span>
          </div>

          {table.getPageCount() > 1 && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="px-3 py-2"
              >
                <ChevronLeftIcon className="h-4 w-4 mr-1" />
                Previous
              </Button>

              <div className="flex items-center gap-1 px-3">
                <span className="text-sm text-gray-600">
                  Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                </span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="px-3 py-2"
              >
                Next
                <ChevronRightIcon className="h-4 w-4 ml-1" />
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
