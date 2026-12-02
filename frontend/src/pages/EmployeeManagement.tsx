import { Box } from "@mui/material";
import { useState, useEffect } from "react";
import Header from "../components/Common/Header";
import SidebarMenu from "../components/Common/SidebarMenu";
import EmployeeManagementMain from "../components/EmployeeManagement/EmployeeManagementMain";
import EmployeeManagementEdit from "../components/EmployeeManagement/EmployeeManagementEdit";

import type { EmployeeData } from "../types/EmployeeData";
import EmployeeManagementRegist from "../components/EmployeeManagement/EmployeeManagementRegist";
import { getEmployeeDataList } from "../services/EmployeeManagementService";
import { getDisplayEmployeeList } from "../utils/EmployeeManagementUtils";

type EmployeeManagementView = 'main' | 'edit' | 'regist';

const EmployeeManagement = () => {

    const [view, setView] = useState<EmployeeManagementView>('main');
    const [error, setError] = useState("");
    const [keyword, setKeyword] = useState("");
    const [employeeList, setEmployeeList] =useState<EmployeeData[]>([]);
    const [selectedEmployee, setSelectedEmployee] =useState<EmployeeData>();

    useEffect(() => { window.scrollTo({ top: 0 }); }, [view]);

    const loadEmployee = async()=>{
         try {
            const data = await getEmployeeDataList();
            setEmployeeList(data);
            console.log(data);
        } catch (error) {
            setError("情報の取得に失敗しました");
        }
    }

    useEffect(() => {
        if (view === 'main') {
            loadEmployee();
        }
    }, [view]);

    const handleSearch = (keyword: string) =>{
        setKeyword(keyword);
    };

    const displayList = getDisplayEmployeeList(
            employeeList,
            keyword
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
                        <EmployeeManagementMain
                            onEditClick={(employee: EmployeeData) => {
                                setSelectedEmployee(employee);
                                setView('edit')
                            }}
                            employeeList={displayList}
                            onSearch={handleSearch}
                            onRegistClick={() => setView('regist')}
                        />
                    )}

                    {view === 'edit' && selectedEmployee && (
                        <EmployeeManagementEdit
                            onClose={() => setView('main')}
                            employee={selectedEmployee}

                        />
                    )}

                    {view === 'regist' && (
                        <EmployeeManagementRegist
                            onClose={() => setView('main')}
                        />
                    )}


                </Box>
            </Box>
        </Box>
    );
};

export default EmployeeManagement;