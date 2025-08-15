import { DataState } from "../enumerator/data-state";

export interface State<T> {
  dataState: DataState,
  appData?: T;
  error?: string
}