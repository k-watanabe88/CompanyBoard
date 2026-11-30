import type { AnonymousQAData } from "../types/AnonymousQAData";
import type { AnonymousQADetailData } from "../types/AnonymousQADetailData";
import type { AnonymousQANewPostData } from "../types/AnonymousQANewPostData";
import type { AnonymousQAAnserData } from "../types/AnonymousQAAnserData";

const getQuestionData = async (): Promise<AnonymousQAData[]> => {
    const response = await fetch(
        `http://localhost:7133/api/qa/List`,
        {
            method: "GET",
        }
    );

    if (!response.ok) {
        throw new Error("情報の取得に失敗しました");
    }

    const data: AnonymousQAData[] = await response.json();

    return data;
};

const getQuestionDetail = async (
    postId: number
): Promise<AnonymousQADetailData> => {
    const response = await fetch(
        `http://localhost:7133/api/qa/detail?postId=${postId}`,
        {
            method: "GET",
        }
    );

    if (!response.ok) {
        throw new Error("情報の取得に失敗しました");
    }

    const data: AnonymousQADetailData = await response.json();

    return data;
};

const toggleResolveQuestion = async (postId: number): Promise<void> => {
    try {
        const response = await fetch(
            "http://localhost:7133/api/qa/Resolve",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    postId: postId
                })
            }
        );

        if (!response.ok) {
            throw new Error("お気に入り状態の更新に失敗しました。");
        }

    } catch (error) {
        console.error(error);
    }
};
const anonymousQANewPost = async (postData: AnonymousQANewPostData) => {
    try {
        const response = await fetch(
            "http://localhost:7133/api/qa/Post",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(postData)
            }
        );

        if (!response.ok) {
            throw new Error("記事の投稿に失敗しました。");
        }

    } catch (error) {
        console.error(error);
    }
};
const addAnonymousQAAnser = async (anserData: AnonymousQAAnserData) => {
    try {
        const response = await fetch(
            "http://localhost:7133/api/qa/anser",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(anserData)
            }
        );

        if (!response.ok) {
            throw new Error("コメントの投稿に失敗しました。");
        }

    } catch (error) {
        console.error(error);
    }
};

const deleteAnonymousQA = async (postId: number) => {
    try {
        const response = await fetch(
            "http://localhost:7133/api/qa/Delete",
            {
                method: "Delete",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ PostId: postId })
            }
        );

        if (!response.ok) {
            throw new Error("記事の削除に失敗しました。");
        }

    } catch (error) {
        console.error(error);
    }
};
export {
    getQuestionData,
    getQuestionDetail,
    toggleResolveQuestion,
    anonymousQANewPost,
    addAnonymousQAAnser,
    deleteAnonymousQA
};
