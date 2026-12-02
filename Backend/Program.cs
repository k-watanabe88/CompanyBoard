using Azure.Monitor.OpenTelemetry.Exporter;
using Backend.Data;
using Backend.Interfaces.DAO;
using Backend.Interfaces.Service;
using Backend.Repositories.DAO;
using Backend.Services;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.Azure.Functions.Worker.OpenTelemetry;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using OpenTelemetry;

var builder = FunctionsApplication.CreateBuilder(args);

builder.ConfigureFunctionsWebApplication();

if (!string.IsNullOrEmpty(Environment.GetEnvironmentVariable("APPLICATIONINSIGHTS_CONNECTION_STRING")))
{
    builder.Services.AddOpenTelemetry()
        .UseFunctionsWorkerDefaults()
        .UseAzureMonitorExporter();
}

//DB�Ƃ̐ڑ��ݒ�
builder.Services.AddDbContext<CompanyBoardContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

builder.Services.AddScoped<IUserDAO, UserDAO>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<INoticeDAO, NoticeDAO>();
builder.Services.AddScoped<INoticeService, NoticeService>();
builder.Services.AddScoped<ITechnicalArticleDAO, TechnicalArticleDAO>();
builder.Services.AddScoped<ITechnicalArticleService, TechnicalArticleService>();
builder.Services.AddScoped<ITechnicalOutputDAO, TechnicalOutputDAO>();
builder.Services.AddScoped<ITechnicalOutputService, TechnicalOutputService>();
builder.Services.AddScoped<IAnonymousQADAO, AnonymousQADAO>();
builder.Services.AddScoped<IAnonymousQAService, AnonymousQAService>();
builder.Services.AddScoped<IEmployeeManagementService, EmployeeManagementService>();

builder.Build().Run();
