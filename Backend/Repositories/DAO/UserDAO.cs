using Backend.Data;
using Backend.Interfaces.DAO;
using Backend.Models.DB;
using Backend.Models.DTO.Responses;
using Backend.Models.DTO.Requests;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Repositories.DAO
{
    public class UserDAO : IUserDAO
    {
        private readonly CompanyBoardContext _context;

        public UserDAO(CompanyBoardContext context)
        {
            _context = context;
        }

        /// <summary>
        /// 社員番号、パスワードによるユーザー情報取得（ログイン時に使用）
        /// </summary>
        /// <param name="employeeId">ユーザーID</param>
        /// <param name="password">パスワード</param>
        /// <returns>ユーザー情報</returns>
        public async Task<User?> GetUserByEmployeeIdAndPassword(string employeeId, string password)
        {
            return await _context.Users.FirstOrDefaultAsync(u => u.EmployeeId == employeeId && u.Password == password);
        }

        public async Task<List<EmployeeManagementResponseDTO>> GetActiveUserList()
        {
            return await _context.Users
       .Where(u => u.IsActive == true)
       .Select(n => new EmployeeManagementResponseDTO
       {
           Id = n.Id,
           Name = n.Name,
           EmployeeId = n.EmployeeId,
           Role = n.Role,
           Department = n.Department
       })
       .ToListAsync();
        }

        public async Task UpdateUser(EmployeeManagementUpdateRequestDTO updateUserInfo)
        {
            var user = _context.Users.FirstOrDefault(u => u.Id == updateUserInfo.Id);
            if (user == null)
            {
                return;
            }
            user.Name = updateUserInfo.Name;
            user.EmployeeId = updateUserInfo.EmployeeId;
            user.Department = updateUserInfo.Department;
            user.Role = updateUserInfo.Role;            
            await _context.SaveChangesAsync();
        }

        public async Task RegistUser(User registUserInfo)
        {
            _context.Users.Add(registUserInfo);
            await _context.SaveChangesAsync();
        }

        public async Task DeactivateUser(int userId)
        {
            var user = _context.Users.FirstOrDefault(u => u.Id == userId);
            if (user == null)
            {
                return;
            }
            user.IsActive = false;
            await _context.SaveChangesAsync();
        }
    }
}
