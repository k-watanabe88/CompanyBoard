import { useEffect } from "react";
import { Box } from "@mui/material";
import { useState } from "react";
import Header from "../components/Common/Header";
import SidebarMenu from "../components/Common/SidebarMenu";
import AnonymousQADetail from "../components/AnonymousQA/AnonymousQADetail";
import AnonymousQAMain from "../components/AnonymousQA/AnonymousQAMain";
import AnonymousQANewPost from "../components/AnonymousQA/AnonymousQANewPost";
import type { AnonymousQAData } from "../types/AnonymousQAData";
import type { AnonymousQADetailData } from "../types/AnonymousQADetailData";
import { getDisplayAnonymousQAList } from "../utils/AnonymousQAUtils";
import { getQuestionData, getQuestionDetail, toggleResolveQuestion, deleteAnonymousQA } from "../services/AnonymousQAService";

type AnonymousQAView = 'main' | 'detail' | 'post';

const AnonymousQA = () => {

    const [view, setView] = useState<AnonymousQAView>('main')
    const [error, setError] = useState("");
    const [selectedTab, setSelectedTab] = useState(0);
    const [questionList, setQuestionList] =
        useState<AnonymousQAData[]>([]);
    const [selectedQuestion, setSelectedQuestion] = useState<AnonymousQADetailData>();

    useEffect(() => { window.scrollTo({ top: 0 }); }, [view]);

    const handleQuestionClick = async (postId: number) => {
        try {
            const data = await getQuestionDetail(postId);
            setSelectedQuestion(data);
            setView('detail');
            window.scrollTo({ top: 0 });
        } catch (error) {
            console.error(error);
        }
    };

    const loadQuestion = async () => {
        try {
            const data = await getQuestionData();
            setQuestionList(data);
            console.log(data);
        } catch (error) {
            setError("情報の取得に失敗しました");
        }
    };

    const loadQuestionDetail = async (postId: number) => {
        try {
            const data = await getQuestionDetail(postId);
            setSelectedQuestion(data);
        } catch (error) {
            setError("情報の取得に失敗しました");
        }
    };

    useEffect(() => {
        if (view === 'main') {
            loadQuestion();
        }
    }, [view]);

    const handleResolveClick = async (postId: number) => {
        await toggleResolveQuestion(postId);
        await loadQuestion(); // お気に入り状態を更新するために記事リストを再読み込み
    }

    const handleDeleteClick = async (postId: number) => {
        try {
            await deleteAnonymousQA(postId);
            await loadQuestion(); // 記事リストを再読み込み
            setView('main'); // メインビューに戻る
            setSelectedQuestion(undefined); // 選択された記事をクリア
        } catch (error) {
            console.error(error);
        }
    };

    const displayList = getDisplayAnonymousQAList(
            questionList,
            selectedTab
        );

    return (
        <Box>
            <header>
                <Header />
            </header>
            <Box
                sx={{
                    display: 'flex',
                    minHeight: 'calc(100vh - 64px)',
                }}
            >
                <SidebarMenu />

                <Box
                    sx={{
                        flexGrow: 1,
                        minWidth: 0,
                        ml: '300px',
                        p: 3,
                    }}
                >

                    {view === 'main' && (
                        <AnonymousQAMain
                            questionList={displayList}
                            selectedTab={selectedTab}
                            onTabChange={setSelectedTab}
                            onQuestionClick={handleQuestionClick}
                            onPostClick={() => setView('post')}
                            onResolveClick={handleResolveClick}                        
                        />
                    )}

                    {view === 'detail' && selectedQuestion && (
                        <AnonymousQADetail
                            onClose={() => setView('main')}
                            post={selectedQuestion}
                            onResolveClick={handleResolveClick}
                            onloadQuestionDetail={loadQuestionDetail}
                            onDeleteClick={handleDeleteClick}
                        />
                    )}

                    {view === 'post' && (
                        <AnonymousQANewPost
                            onClose={() => setView('main')}
                        />
                    )}

                </Box>
            </Box>
        </Box>
    );
};

export default AnonymousQA;