import django.db.models.deletion
from django.db import migrations, models


def delete_old_landing_images(apps, schema_editor):
    LandingImages = apps.get_model("main", "LandingImages")
    LandingImages.objects.using(schema_editor.connection.alias).all().delete()


class Migration(migrations.Migration):

    dependencies = [
        ("main", "0005_category_slug"),
        ("services", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(
            delete_old_landing_images,
            migrations.RunPython.noop,
        ),
        migrations.RenameModel(
            old_name="LandingImages",
            new_name="LandingImage",
        ),
        migrations.RemoveField(
            model_name="services",
            name="category",
        ),
        migrations.AlterField(
            model_name="landingimage",
            name="category",
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.PROTECT,
                related_name="landing_images",
                to="services.category",
            ),
        ),
        migrations.DeleteModel(
            name="Category",
        ),
        migrations.DeleteModel(
            name="Services",
        ),
    ]
