using Backend.Interfaces.DAO;
using Backend.Interfaces.Service;
using Backend.Models.DB;
using Backend.Models.DTO.Requests;
using Backend.Models.DTO.Requests.Common;
using Backend.Models.DTO.Responses;
using Backend.Repositories.DAO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Backend.Services
{
    public class AnonymousQAService : IAnonymousQAService
    {
        private readonly IAnonymousQADAO _AnonymousQADAO;

        public AnonymousQAService(IAnonymousQADAO AnonymousQADAO)
        {
            _AnonymousQADAO = AnonymousQADAO;
        }

        public async Task<List<AnonymousQAResponseDTO>> GetQuestionList(int userId)
        {
            var questionList = await _AnonymousQADAO.GetQuestionList(userId);
            return questionList;
        }

        public async Task<AnonymousQADetailResponseDTO?> GetAnonymousQADetail(int userId, int postId)
        {
            var anonymousQADetail = await _AnonymousQADAO.GetAnonymousQADetail(userId, postId);
            return anonymousQADetail;
        }

        public async Task<bool> ToggleAnonymousQAResolve(int userId, int postId)
        {
            var result = await _AnonymousQADAO.ToggleAnonymousQAResolve(userId, postId);
            return result;
        }

        public async Task AddAnonymousQAQuestion(AnonymousQANewQuestionRequestDTO request, int userId)
        {
            var anonymousQAQuestionInfo = new AnonymouQaquestion
            {
                Title = request.Title,
                Text = request.Text,
                CreatedAt = DateTime.Now,
                UserId = userId,
                IsResolved = false
            };
            await _AnonymousQADAO.AddAnonymousQAQuestion(anonymousQAQuestionInfo);
        }

        public async Task AddAnonymousQAComment(AnonymousQAAnserRequestDTO request, int userId)
        {
            var anonymousQAAnserInfo = new AnonymouQaanser
            {
                QuestionId = request.PostId,
                Text = request.Text,
                CreatedAt = DateTime.Now,
                UserId = userId
            };
            await _AnonymousQADAO.AddAnonymousQAAnser(anonymousQAAnserInfo);
        }
        public async Task DeleteAnonymousQAQuestion(DeletePostRequestDTO request)
        {
            await _AnonymousQADAO.DeleteAnonymousQAAnser(request.PostId);
            await _AnonymousQADAO.DeleteAnonymousQAQuestions(request.PostId);
        }
    }
}
