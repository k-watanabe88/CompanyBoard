import React from "react";
import AddIcon from '@mui/icons-material/Add';
import { Box, Tab, Tabs } from "@mui/material";
import Button from "@mui/material/Button";


type AnonymousQAToolbarProps = {
    onPostClick: () => void;
    selectedTab: number;
    onTabChange: (value: number) => void;
}

const AnonymousQAToolbar = ({ onPostClick, selectedTab, onTabChange }: AnonymousQAToolbarProps) => {


    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Tabs
                    value={selectedTab}
                    onChange={(_, newValue) => onTabChange(newValue)}
                    textColor="secondary"
                    indicatorColor="secondary"
                    aria-label="secondary tabs example"
                >
                    <Tab value={0} label="未解決" />
                    <Tab value={1} label="解決済み" />
                    <Tab value={2} label="投稿履歴" />
                </Tabs>
                <Box sx={{
                    display: 'flex',
                    gap: 2,
                    px: 2,
                }}>
                    <Button
                        variant="contained"
                        onClick={onPostClick}
                        sx={{
                            borderRadius: 10,
                            px: 3,
                            py: 1,
                        }}
                    >
                        <AddIcon />
                        新規投稿
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}

export default AnonymousQAToolbar;