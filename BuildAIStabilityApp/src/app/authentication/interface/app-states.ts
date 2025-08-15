import {DataState} from "../enumerator/data-state";
import { Events } from "./events";
import { Role } from "./roles";
import { User } from "./users";

export interface LoginState {
  dataState: DataState;
  loginSuccess?: boolean;
  error?: string;
  message?: string;
  isUsingMfa?: boolean;
  telephone?: string;
}

export interface CustomHttpResponse<T> {
  timestamp: Date;
  statusCode: number;
  status: string;
  message: string;
  reason?: string;
  developerMessage?: string;
  data?: T;
}

export interface Profile {
  user: User;
  events?: Events[]
  roles?: Role[];
  access_token?: string;
  refresh_token?: string;
}