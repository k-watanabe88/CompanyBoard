/**
 * 社内掲示板画面の投稿データの型
 */
type AnonymousQAData = {
    Id: number;
    Title: string;
    PostUserId: number;
    PostUserName: string;
    CreatedAt: string;
    IsResolve: boolean;
}

export type {AnonymousQAData};