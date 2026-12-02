using Backend.Interfaces.Service;
using Backend.Models.DTO.Requests.Common;
using Backend.Models.DTO.Requests;
using Backend.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;
using System.Net;

namespace Backend.Functions;

public class EmployeeManagementFunction
{
    private readonly IEmployeeManagementService _employeeManagementService;

    public EmployeeManagementFunction(IEmployeeManagementService employeeManagementService)
    {
        _employeeManagementService = employeeManagementService;
    }

    [Function("Employees")]
    public async Task<HttpResponseData> GetActiveUserList(
        [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "management/employees")] HttpRequestData req)
    {
        var activeUserList = await _employeeManagementService.GetActiveUserList();
        var response = req.CreateResponse(HttpStatusCode.OK);
        await response.WriteAsJsonAsync(activeUserList);
        return response;
    }

    [Function("EmployeeUpdate")]
    public async Task<HttpResponseData> UpdateUser(
        [HttpTrigger(AuthorizationLevel.Anonymous, "put", Route = "management/update")] HttpRequestData req)
    {
        var request = await req.ReadFromJsonAsync<EmployeeManagementUpdateRequestDTO>();
        if (request == null)
        {
            return req.CreateResponse(HttpStatusCode.BadRequest);
        }
        await _employeeManagementService.UpdateUser(request);

        return req.CreateResponse(HttpStatusCode.OK);
    }

    [Function("EmployeeRegist")]
    public async Task<HttpResponseData> RegistUser(
    [HttpTrigger(AuthorizationLevel.Anonymous, "post", Route = "management/regist")] HttpRequestData req)
    {
        var request = await req.ReadFromJsonAsync<EmployeeManagementRegistRequestDTO>();
        if (request == null)
        {
            return req.CreateResponse(HttpStatusCode.BadRequest);
        }
        await _employeeManagementService.RegistUser(request);

        return req.CreateResponse(HttpStatusCode.Created);
    }

    [Function("EmployeeDeactivate")]
    public async Task<HttpResponseData> DeactivateUser(
    [HttpTrigger(AuthorizationLevel.Anonymous, "patch", Route = "management/{id}/deactivate")] HttpRequestData req, int id)
    {
        if (id <= 0)
        {
            return req.CreateResponse(HttpStatusCode.BadRequest);
        }

        await _employeeManagementService.DeactivateUser(id);

        return req.CreateResponse(HttpStatusCode.NoContent);
    }
}