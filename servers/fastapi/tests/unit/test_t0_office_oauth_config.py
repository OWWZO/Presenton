from utils.get_env import (
    DEFAULT_T0_OFFICE_OAUTH_ISSUER,
    get_t0_office_oauth_issuer,
)


def test_issuer_is_built_in():
    assert get_t0_office_oauth_issuer() == DEFAULT_T0_OFFICE_OAUTH_ISSUER
