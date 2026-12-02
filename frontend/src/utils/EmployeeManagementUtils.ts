import type { EmployeeData } from "../types/EmployeeData";

export const getDisplayEmployeeList = (
    employeeList: EmployeeData[],
    keyword: string
): EmployeeData[] => {

    return employeeList
        .filter(item =>
            (item.Name.includes(keyword) ||
                item.EmployeeId.includes(keyword)
            )
        );
};