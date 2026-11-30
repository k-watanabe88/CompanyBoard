using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Models.DTO.Requests
{
    public class AnonymousQAAnserRequestDTO
    {
        public int PostId { get; set; }
        required
        public string Text
        { get; set; }
    }
}
