using Backend.Models.DB;
using Backend.Models.DTO.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Interfaces.DAO
{
    public interface IAnonymousQADAO
    {
        Task<List<AnonymousQAResponseDTO>> GetQuestionList(int userId);
        Task<AnonymousQADetailResponseDTO?> GetAnonymousQADetail(int userId, int postId);
        Task<bool> ToggleAnonymousQAResolve(int userId, int postId);
        Task AddAnonymousQAQuestion(AnonymouQaquestion anonymouQAQuestion);
        Task AddAnonymousQAAnser(AnonymouQaanser anonymouQAAnser);
        Task DeleteAnonymousQAAnser(int postId);
        Task DeleteAnonymousQAQuestions(int postId);
    }
}
