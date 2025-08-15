import React, { FC } from "react";
import { HStack, Button, Box, Flex } from "@chakra-ui/react";

import { IconButton } from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";

type PaginationProps = {
  table: any;
};

export const Pagination: FC<PaginationProps> = ({ table }) => {
  return (
    <Box display="flex" alignItems={"center"} justifyContent="flex-end">
      <Flex mr={"2"}>
        <select
          value={table.getState().pagination.pageSize}
          onChange={(e) => {
            table.setPageSize(Number(e.target.value));
          }}
        >
          {[10, 20, 30, 40, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              Show {pageSize}
            </option>
          ))}
        </select>
      </Flex>

      <Flex mr={2}>
        <Box mr={2}>Page</Box>
        <strong>
          {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </strong>
      </Flex>

      <HStack my="3" spacing="1">
        <IconButton
          aria-label="previous page"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          variant="outline"
        >
          <ChevronLeftIcon />
        </IconButton>

        <IconButton
          aria-label="next page"
          onClick={() => (table.getCanNextPage() ? table.nextPage() : null)}
          disabled={!table.getCanNextPage()}
          variant="outline"
        >
          <ChevronRightIcon />
        </IconButton>
      </HStack>
    </Box>
  );
};
