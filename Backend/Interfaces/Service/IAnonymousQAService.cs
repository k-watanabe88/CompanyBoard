using Backend.Models.DTO.Requests;
using Backend.Models.DTO.Requests.Common;
using Backend.Models.DTO.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Interfaces.Service
{
    public interface IAnonymousQAService
    {
        Task<List<AnonymousQAResponseDTO>> GetQuestionList(int userId);
        Task<AnonymousQADetailResponseDTO?> GetAnonymousQADetail(int userId, int postId);
        Task<bool> ToggleAnonymousQAResolve(int userId, int postId);
        Task AddAnonymousQAQuestion(AnonymousQANewQuestionRequestDTO request, int userId);
        Task AddAnonymousQAComment(AnonymousQAAnserRequestDTO request, int userId);
        Task DeleteAnonymousQAQuestion(DeletePostRequestDTO request);
    }
}
