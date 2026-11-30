using Backend.Data;
using Backend.Interfaces.DAO;
using Backend.Models.DTO.Responses;
using Backend.Models.DTO.Responses.Common;
using Microsoft.EntityFrameworkCore;
using Backend.Models.DB;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Security.Cryptography;

namespace Backend.Repositories.DAO
{
    public class AnonymousQADAO : IAnonymousQADAO
    {
        private readonly CompanyBoardContext _context;
        public AnonymousQADAO(CompanyBoardContext context)
        {
            _context = context;
        }
        public async Task<List<AnonymousQAResponseDTO>> GetQuestionList(int userId)
        {
            return await _context.AnonymouQaquestions
        .OrderByDescending(n => n.CreatedAt)
        .Select(n => new AnonymousQAResponseDTO
        {
            Id = n.Id,
            Title = n.Title,
            CreatedAt = n.CreatedAt,
            PostUserId = n.UserId,
            IsResolve = n.IsResolved,

            PostUserName = (
    from user in _context.Users
    join question in _context.AnonymouQaquestions
        on user.Id equals question.UserId
    where question.Id == n.Id
    select user.Name
).FirstOrDefault(),

        })
        .ToListAsync();
        }

        public async Task<AnonymousQADetailResponseDTO?> GetAnonymousQADetail(
    int userId,
    int postId)
        {
            return await _context.AnonymouQaquestions
                .Where(n => n.Id == postId)
                .Select(n => new AnonymousQADetailResponseDTO
                {
                    Id = n.Id,
                    Title = n.Title,
                    Text = n.Text,
                    CreatedAt = n.CreatedAt,
                    PostUserId = n.UserId,
                    PostUserName = (
                        from user in _context.Users
                        join post in _context.TechnicalArticlePosts
                            on user.Id equals post.UserId
                        where post.Id == n.Id
                        select user.Name
                    ).FirstOrDefault(),
                    IsResolve = n.IsResolved,

                    // 回答一覧
                    Ansers = (
                from anser in _context.AnonymouQaansers
                join user in _context.Users
                    on anser.UserId equals user.Id
                where anser.QuestionId == n.Id
                select new AnonymousQAAnserResponseDTO
                {
                    Id = anser.Id,
                    AnserUserName = user.Name,
                    Text = anser.Text,
                    CreatedAt = anser.CreatedAt
                }).ToList()
                })
                .FirstOrDefaultAsync();
        }

        public async Task<bool> ToggleAnonymousQAResolve(int userId, int postId)
        {
            // 確認レコードを取得
            var anonymousQAResolve = await _context.AnonymouQaquestions
                .FirstOrDefaultAsync(n =>
                    n.Id == postId);

            if (anonymousQAResolve.IsResolved)
            {
                anonymousQAResolve.IsResolved = false;
            }
            else
            {
                anonymousQAResolve.IsResolved = true;
            }
            Console.WriteLine(anonymousQAResolve.IsResolved); // デバッグ用の出力
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task AddAnonymousQAQuestion(AnonymouQaquestion anonymouQAQuestion)
        {
            _context.AnonymouQaquestions.Add(anonymouQAQuestion);
            await _context.SaveChangesAsync();
        }

        public async Task AddAnonymousQAAnser(AnonymouQaanser anonymouQAAnser)
        {
            _context.AnonymouQaansers.Add(anonymouQAAnser);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAnonymousQAAnser(int postId)
        {
            var ansers = await _context.AnonymouQaansers
                .Where(x => x.QuestionId == postId)
                .ToListAsync();

            if (ansers.Count == 0)
            {
                return;
            }

            _context.AnonymouQaansers.RemoveRange(ansers);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAnonymousQAQuestions(int postId)
        {
            var post = await _context.AnonymouQaquestions
                .FirstOrDefaultAsync(x => x.Id == postId);

            if (post == null)
            {
                return;
            }

            _context.AnonymouQaquestions.Remove(post);
            await _context.SaveChangesAsync();
        }
    }
}
