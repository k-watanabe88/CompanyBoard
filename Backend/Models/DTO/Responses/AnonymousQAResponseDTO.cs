using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Models.DTO.Responses
{
    public class AnonymousQAResponseDTO
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public int? PostUserId { get; set; }
        public string PostUserName { get; set; } = string.Empty;
        public DateTime? CreatedAt { get; set; }
        public bool? IsResolve { get; set; }
    }
}
