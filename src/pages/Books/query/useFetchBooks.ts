/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * @format
 */
import { useQuery } from "react-query";
import BookDataService from "services/book.services";
import { QueryKeys } from "../../../utils/QueryKeys";

export interface ILeadStatus {
  id: number;
  leadSourceName: string;
  status: number;
  createdOn: string;
  updatedOn: string | null;
}

export interface IResponseLeadStatus {
  data: ILeadStatus[];
  statusCode: number;
}

async function fetchAllBook(): Promise<any | undefined> {
  const bookService = BookDataService();

  try {
    const url: any = bookService.getAllBooks();
    const response: any = await url;
    return response;
  } catch (error: any) {
    return undefined;
  }
}

const useFetchAllBook = () => {
  const cacheKey = [QueryKeys.getAllBook];
  return useQuery(cacheKey, () => fetchAllBook());
};

export { useFetchAllBook };
