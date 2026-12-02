using Backend.Interfaces.DAO;
using Backend.Interfaces.Service;
using Backend.Models.DTO.Responses;
using Backend.Models.DTO.Requests;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Backend.Models.DB;

namespace Backend.Services
{
    public class EmployeeManagementService: IEmployeeManagementService
    {
        private readonly IUserDAO _userDAO;

        public EmployeeManagementService(IUserDAO userDAO)
        {
            _userDAO = userDAO;
        }

        public async Task<List<EmployeeManagementResponseDTO>> GetActiveUserList()
        {
            var activeUserList = await _userDAO.GetActiveUserList();
            return activeUserList;
        }

        public async Task UpdateUser(EmployeeManagementUpdateRequestDTO request)
        {
            await _userDAO.UpdateUser(request);
        }

        public async Task RegistUser(EmployeeManagementRegistRequestDTO request)
        {
            var registUserInfo = new User
            {
                Name = request.Name,
                EmployeeId = request.EmployeeId,
                Role = request.Role,
                Department = request.Department,
                Password = request.Password,
                IsActive = true
            };
            await _userDAO.RegistUser(registUserInfo);
        }

        public async Task DeactivateUser(int userId)
        {
            await _userDAO.DeactivateUser(userId);
        }
    }
}
