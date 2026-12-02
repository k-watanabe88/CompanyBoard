using Backend.Models.DTO.Requests;
using Backend.Models.DTO.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Interfaces.Service
{
    public interface IEmployeeManagementService
    {
        Task<List<EmployeeManagementResponseDTO>> GetActiveUserList();
        Task UpdateUser(EmployeeManagementUpdateRequestDTO updateUserInfo);
        Task RegistUser(EmployeeManagementRegistRequestDTO request);
        Task DeactivateUser(int userId);

    }
}
