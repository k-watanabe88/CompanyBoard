import ArticleIcon from '@mui/icons-material/Article';
import ForumIcon from '@mui/icons-material/Forum';
import { Box } from "@mui/material";
import Typography from "@mui/material/Typography";
import type { EmployeeData } from "../../types/EmployeeData";
import EmployeeManagementList from './EmployeeManagementList';
import EmployeeManagementToolbar from "./EmployeeManagementToolbar";
import SearchBar from "../Common/SearchBar";

type EmployeeManagementMainProps = {
    onEditClick: (notice: EmployeeData) => void;
    onRegistClick: () => void;
    onSearch: (keyword: string) => void;
    employeeList: EmployeeData[];
};

const EmployeeManagementMain = ({
    onEditClick,
    onRegistClick,
    onSearch,
    employeeList
}: EmployeeManagementMainProps) => {

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 3,
                    width: '100%',
                }}
            >
                {/* 左側: アイコン、タイトル、説明文 */}
                <Box>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            mb: 0.5,
                        }}
                    >
                        <ForumIcon sx={{ fontSize: 32, color: '#e91e63' }} />
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 'bold',
                                color: '#8B0020',
                            }}
                        >
                            社員管理
                        </Typography>
                    </Box>

                    <Typography variant="body2" color="text.secondary">
                        システムを利用する社員のアカウント情報や権限の管理を行います。
                    </Typography>
                </Box>
                <Box sx={{ minWidth: 300 }}>
                    <SearchBar onSearch={onSearch} />
                </Box>
            </Box>

            <EmployeeManagementToolbar
                onRegistClick={onRegistClick}
            />
            <EmployeeManagementList
                onEditClick={onEditClick}
                employeeList={employeeList}
            />
        </>
    );
};

export default EmployeeManagementMain;