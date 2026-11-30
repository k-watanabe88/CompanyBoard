import type { AnonymousQAAnser } from "./AnonymousQAAnser";
/**
 * 
 */
type AnonymousQADetailData = {
    Id: number;
    Title: string;
    Text: string;
    PostUserId: number
    PostUserName: string;
    CreatedAt: string;
    IsResolve: boolean;
    Ansers: AnonymousQAAnser[]
}

export type { AnonymousQADetailData }