from apps.accounts.admin import UserAdmin


def test_user_admin_displays_expected_fields():
    expected_fields = (
        "first_name",
        "last_name",
        "phone_number",
    )

    assert UserAdmin.fields == expected_fields
    assert UserAdmin.list_display == expected_fields
