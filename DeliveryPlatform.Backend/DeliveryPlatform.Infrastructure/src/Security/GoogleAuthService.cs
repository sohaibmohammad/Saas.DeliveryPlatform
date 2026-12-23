using DeliveryPlatform.API.Options;
using DeliveryPlatform.Application.src.Abstractions.Security;
using Google.Apis.Auth;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace DeliveryPlatform.Infrastructure.src.Security;

public class GoogleAuthService : IGoogleAuthService
{
    private readonly GoogleAuthOptions _options;
    private readonly ILogger<GoogleAuthService> _logger;

    public GoogleAuthService(
        IOptions<GoogleAuthOptions> options,
        ILogger<GoogleAuthService> logger)
    {
        _options = options.Value;
        _logger = logger;
    }

    public async Task<GoogleUserInfo?> ValidateIdTokenAsync(
        string idToken,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(idToken))
        {
            _logger.LogWarning("Google sign-in failed: ID token was missing.");
            return null;
        }

        if (string.IsNullOrWhiteSpace(_options.ClientId))
        {
            _logger.LogError("Google sign-in failed: GoogleAuth:ClientId is not configured.");
            return null;
        }

        try
        {
            var payload = await GoogleJsonWebSignature.ValidateAsync(
                idToken,
                new GoogleJsonWebSignature.ValidationSettings
                {
                    Audience = new[] { _options.ClientId.Trim() }
                });

            cancellationToken.ThrowIfCancellationRequested();

            if (string.IsNullOrWhiteSpace(payload.Subject) ||
                string.IsNullOrWhiteSpace(payload.Email))
            {
                _logger.LogWarning("Google sign-in failed: token payload was missing required claims.");
                return null;
            }

            return new GoogleUserInfo(
                payload.Subject,
                payload.Email,
                payload.EmailVerified);
        }
        catch (InvalidJwtException ex)
        {
            _logger.LogWarning(
                "Google sign-in failed: ID token validation rejected the token. Reason: {Reason}",
                ex.Message);
            return null;
        }
        catch (ArgumentException ex)
        {
            _logger.LogWarning(
                "Google sign-in failed: ID token was malformed. Reason: {Reason}",
                ex.Message);
            return null;
        }
    }
}