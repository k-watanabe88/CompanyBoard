import type { AnonymousQAData } from "../types/AnonymousQAData";

export const getDisplayAnonymousQAList = (
    questionList: AnonymousQAData[],
    selectedTab: number,
): AnonymousQAData[] => {

    return questionList
        .filter(item =>
            selectedTab === 0
                ? !item.IsResolve
                : selectedTab === 1
                    ? item.IsResolve
                    : item.PostUserId === 3
        );
};