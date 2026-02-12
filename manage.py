#!/usr/bin/env python
import os
import sys
from types import ModuleType

def main():
    # --- PATCH BOSHLANISHI ---
    if 'pkg_resources' not in sys.modules:
        m = ModuleType('pkg_resources')
        sys.modules['pkg_resources'] = m
        def resource_filename(package_or_requirement, resource_name):
            import face_recognition_models
            base_dir = os.path.dirname(face_recognition_models.__file__)
            return os.path.join(base_dir, resource_name)
        m.resource_filename = resource_filename
    # --- PATCH TUGASHI ---

    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings') # o'z loyiha nomingizni tekshiring
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError("Couldn't import Django...") from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()