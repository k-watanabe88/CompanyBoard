using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Models.DTO.Requests
{
    public class EmployeeManagementRegistRequestDTO
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;

        public string EmployeeId { get; set; } = string.Empty;

        public string Role { get; set; } = string.Empty;

        public string Department { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}
