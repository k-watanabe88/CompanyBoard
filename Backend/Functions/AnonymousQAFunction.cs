using Backend.Interfaces.Service;
using Backend.Models.DTO.Requests;
using Backend.Models.DTO.Requests.Common;
using Backend.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;
using System.Net;

namespace Backend.Functions;

public class AnonymousQAFunction
{
    private readonly IAnonymousQAService _AnonymousQAService;

    public AnonymousQAFunction(IAnonymousQAService AnonymousQAService)
    {
        _AnonymousQAService = AnonymousQAService;
    }

    [Function("AnonymousQAList")]
    public async Task<HttpResponseData> GetQuestionList(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "qa/List")] HttpRequestData req)
    {
        var userId = 3; // 認証から取り出す形に変更
        var questionListInfo = await _AnonymousQAService.GetQuestionList(userId);
        var response = req.CreateResponse(HttpStatusCode.OK);
        await response.WriteAsJsonAsync(questionListInfo);
        return response;
    }

    [Function("AnonymousQADetail")]
    public async Task<HttpResponseData> GetAnonymousQADetail(
            [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "qa/Detail")] HttpRequestData req)
    {
        var query = System.Web.HttpUtility.ParseQueryString(req.Url.Query);
        if (!int.TryParse(query["postId"], out int postId))
        {
            var badResponse = req.CreateResponse(HttpStatusCode.BadRequest);
            return badResponse;
        }
        var userId = 3; // 認証から取り出す形に変更
        var anonymousQADetailInfo = await _AnonymousQAService.GetAnonymousQADetail(userId, postId);
        var response = req.CreateResponse(HttpStatusCode.OK);
        await response.WriteAsJsonAsync(anonymousQADetailInfo);
        return response;
    }

    [Function("AnonymousQAResolve")]
    public async Task<HttpResponseData> AnonymousQAResolve(
        [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "qa/Resolve")] HttpRequestData req)
    {
        var request = await req.ReadFromJsonAsync<AnonymousQAResolveRequestDTO>();

        if (request == null || request.PostId <= 0)
        {
            return req.CreateResponse(HttpStatusCode.BadRequest);
        }
        var userId = 3; // 認証から取り出す形に変更

        var result = await _AnonymousQAService.ToggleAnonymousQAResolve(
            userId, request.PostId);

        if (!result)
        {
            return req.CreateResponse(HttpStatusCode.NotFound);
        }

        return req.CreateResponse(HttpStatusCode.OK);
    }

    [Function("AnonymousQANewPost")]
    public async Task<HttpResponseData> AnonymousQANewPost(
    [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "qa/Post")] HttpRequestData req)
    {
        var request = await req.ReadFromJsonAsync<AnonymousQANewQuestionRequestDTO>();
        var userId = 3; // 認証から取り出す形に変更
        if (request == null || userId <= 0)
        {
            return req.CreateResponse(HttpStatusCode.BadRequest);
        }
        await _AnonymousQAService.AddAnonymousQAQuestion(request, userId);

        return req.CreateResponse(HttpStatusCode.Created);
    }

    [Function("AnonymousQANewComment")]
    public async Task<HttpResponseData> AnonymousQANewComment(
    [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "qa/anser")] HttpRequestData req)
    {
        var request = await req.ReadFromJsonAsync<AnonymousQAAnserRequestDTO>();
        var userId = 3; // 認証から取り出す形に変更
        if (request == null || userId <= 0)
        {
            return req.CreateResponse(HttpStatusCode.BadRequest);
        }
        await _AnonymousQAService.AddAnonymousQAComment(request, userId);

        return req.CreateResponse(HttpStatusCode.Created);
    }

    [Function("AnonymousQADelete")]
    public async Task<HttpResponseData> AnonymousQAQuestionDelete(
    [HttpTrigger(AuthorizationLevel.Anonymous, "delete", Route = "qa/Delete")] HttpRequestData req)
    {
        var request = await req.ReadFromJsonAsync<DeletePostRequestDTO>();
        if (request == null)
        {
            return req.CreateResponse(HttpStatusCode.NoContent);
        }
        await _AnonymousQAService.DeleteAnonymousQAQuestion(request);

        return req.CreateResponse(HttpStatusCode.Created);
    }
}