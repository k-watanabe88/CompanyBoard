import CommentIcon from '@mui/icons-material/Comment';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PersonIcon from '@mui/icons-material/Person';
import ArrowBackSharpIcon from '@mui/icons-material/ArrowBackSharp';
import { Box, Button, Card, CardContent, Collapse, IconButton, Typography, Chip } from '@mui/material';
import Divider from '@mui/material/Divider';
import { useState } from 'react';
import type { AnonymousQADetailData } from '../../types/AnonymousQADetailData';
import AnonymouQAAnserForm from './AnonymouQAAnserForm';
import AnonymousQAAnserList from './AnonymousQAAnserList';
import { formatDateTime } from '../../utils/DateUtils';
import type { AnonymousQAAnserData } from '../../types/AnonymousQAAnserData';
import { addAnonymousQAAnser } from '../../services/AnonymousQAService';

type AnonymousQADetailProps = {
    post: AnonymousQADetailData;
    onClose: () => void;
    onResolveClick: (postId: number) => void;
    onloadQuestionDetail: (postId: number) => void;
    onDeleteClick: (postId: number) => void;
};

const AnonymousQADetail = ({ post, onClose, onResolveClick, onDeleteClick, onloadQuestionDetail }: AnonymousQADetailProps) => {

    const buttonColor = post.IsResolve ? '#008577' : '#ed8b00';

    const handleResolveClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        await onResolveClick(post.Id);
        await onloadQuestionDetail(post.Id);
    }

    const sendAnser = async (anserData: AnonymousQAAnserData) => {
        await addAnonymousQAAnser(anserData);
        await onloadQuestionDetail(post.Id);
    };
    return (
        <Box>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    px: 2,
                    py: 1,
                    mb: 2,
                }}
            >
                <Typography
                    onClick={onClose}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        cursor: 'pointer',
                        color: 'primary.main',
                    }}
                >
                    <ArrowBackSharpIcon />
                    戻る
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => onDeleteClick(post.Id)}
                    sx={{
                        borderRadius: 10,
                        px: 3,
                        py: 1,
                    }}
                >
                    <DeleteIcon />
                    削除する
                </Button>
            </Box>
            <Card
                variant="outlined"
                sx={{
                    borderRadius: 2,
                    overflow: 'hidden',
                    mb: 5,
                }}
            >
                <CardContent>
                    <Box sx={{ textAlign: 'left', mb: 2, px: 2 }}>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                            }}
                        >
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography variant="h6" gutterBottom>
                                    {post.Title}
                                </Typography>

                                <Typography
                                    variant="subtitle2"
                                    color="text.secondary"
                                >
                                    投稿日時：{formatDateTime(post.CreatedAt)}
                                </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<CheckIcon />}
                                    onClick={handleResolveClick}
                                    disabled={post.PostUserId !== 3}
                                    sx={{
                                        color: buttonColor,
                                        borderColor: buttonColor,
                                        '&:hover': {
                                            color: buttonColor,
                                            borderColor: buttonColor,
                                            backgroundColor: `${buttonColor}0A`,
                                        },
                                        '&.Mui-disabled': {
                                            color: buttonColor,
                                            borderColor: buttonColor,
                                            opacity: 1,
                                        },
                                    }}
                                >
                                    {post.PostUserId === 3 ? (
                                        post.IsResolve ? '未解決に戻す' : '解決に変更'
                                    ) : (
                                        post.IsResolve ? '解決済み' : '未解決'
                                    )}
                                </Button>
                            </Box>
                        </Box>
                        <Divider sx={{ my: 1.5 }} />
                        <Box sx={{ textAlign: 'left', mb: 2 }}>
                            <Typography variant="body1" gutterBottom>
                                {post.Text}
                            </Typography>
                        </Box>
                        <Divider sx={{ my: 1.5 }} />
                    </Box>
                    <AnonymousQAAnserList
                    ansers={post.Ansers}
                    />
                </CardContent>
            </Card>
            <AnonymouQAAnserForm 
            sendAnser={sendAnser}
            postId={post.Id}/>
        </Box>
    );
};

export default AnonymousQADetail;