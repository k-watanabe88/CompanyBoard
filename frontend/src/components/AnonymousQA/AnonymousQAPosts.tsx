import { Box, Card, CardActionArea, CardContent, Divider, Button, Typography } from '@mui/material';
import { useState } from 'react';
import CheckIcon from '@mui/icons-material/Check';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import PersonIcon from '@mui/icons-material/Person';
import type { AnonymousQAData } from '../../types/AnonymousQAData';
import { formatDate } from '../../utils/DateUtils';

type AnonymousQAPostsProps = {
    questionList: AnonymousQAData[];
    onQuestionClick: (postId: number) => void;
    onResolveClick: (postId: number) => void;
};


const AnonymousQAPosts = ({ questionList, onQuestionClick, onResolveClick }: AnonymousQAPostsProps) => {

    return (
        <>
            {questionList.map((question) => {
                const buttonColor = question.IsResolve ? '#008577' : '#ed8b00';

                return (
                    <Box>

                        <Card
                            variant="outlined"
                            onClick={() => onQuestionClick(question.Id)}
                            sx={{
                                borderRadius: 2,
                                overflow: 'hidden',
                                cursor: 'pointer',
                            }}
                        >

                            <CardContent>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        gap: 2,
                                        mb: 2,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1.5,
                                            minWidth: 0,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                bgcolor: '#F0F0F0',
                                                borderRadius: 1.5,
                                                p: 1,
                                                flexShrink: 0,
                                            }}
                                        >
                                            <DescriptionOutlinedIcon
                                                sx={{ color: '#555555' }}
                                            />
                                        </Box>

                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 'bold',
                                                overflowWrap: 'anywhere',
                                            }}
                                        >
                                            {question.Title}
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            flexShrink: 0,
                                        }}
                                    >
                                        <Button
                                            variant="outlined"
                                            startIcon={<CheckIcon />}
                                            onClick={(e) => {
                                            e.stopPropagation();
                                            onResolveClick(question.Id);
                                        }}
                                            disabled={question.PostUserId !== 3}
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
                                            {question.PostUserId === 3 ? (
                                                question.IsResolve ? '未解決に戻す' : '解決に変更'
                                            ) : (
                                                question.IsResolve ? '解決済み' : '未解決'
                                            )}
                                        </Button>
                                    </Box>
                                </Box>

                                <Divider sx={{ my: 1.5 }} />

                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        gap: 2,
                                        mt: 2,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1,
                                            minWidth: 0,
                                        }}
                                    >
                                        <PersonIcon
                                            sx={{ color: 'text.secondary', fontSize: 20 }}
                                        />

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            匿名（田中）
                                        </Typography>
                                    </Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ whiteSpace: 'nowrap' }}
                                    >
                                        {formatDate(question.CreatedAt)}
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>

                    </Box>
                );
            })}
        </>
    );
};


export default AnonymousQAPosts;