using Backend.Models.DB;
using Backend.Models.DTO.Requests;
using Backend.Models.DTO.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Interfaces.DAO
{
    public interface IUserDAO
    {
        Task<User?> GetUserByEmployeeIdAndPassword(string employeeId, string password);
        Task<List<EmployeeManagementResponseDTO>> GetActiveUserList();
        Task UpdateUser(EmployeeManagementUpdateRequestDTO updateUserInfo);
        Task RegistUser(User registUserInfo);
        Task DeactivateUser(int userId);
    }
}
