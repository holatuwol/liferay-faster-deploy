#!/usr/bin/env python

from collections import defaultdict
import json
import os
from pathlib import Path
import shutil
from subprocess import Popen, PIPE

try:
    from subprocess import DEVNULL
except ImportError:
    import os

    DEVNULL = open(os.devnull, "wb")


def _get_windows_binary():
    cmd_binary = shutil.which('cmd.exe')

    if cmd_binary is None:
        return None

    pipe = Popen([cmd_binary, '/c', 'echo %USERNAME%'], stdout=PIPE, stderr=DEVNULL)
    out, _ = pipe.communicate()
    windows_user_name = out.decode("UTF-8", "replace").strip()

    if len(windows_user_name) == 0:
        return None

    matches = list(Path('/mnt/c/Users/%s/AppData/Local/Microsoft/WinGet/Packages' % windows_user_name).rglob('op.exe'))

    if matches:
        return matches[0]

    return None

def _op(cmd, args):
    op_binary = shutil.which('op')

    if op_binary is None:
        op_binary = _get_windows_binary()

    assert op_binary is not None, 'Missing 1Password CLI'

    pipe = Popen([op_binary, cmd] + list(args), stdout=PIPE, stderr=DEVNULL)
    out, _ = pipe.communicate()
    return out.decode("UTF-8", "replace").strip()


def item(uuid, fields):
    data = _op(
        "item", ["get", uuid, "--reveal", "--format", "json", "--fields", fields]
    )

    fields_dict = defaultdict(str)

    if len(data) == 0:
        return fields_dict
    elif data[0] == "[":
        fields_dict.update({item["id"]: item["value"] for item in json.loads(data)})
    else:
        item = json.loads(data)
        fields_dict.update({item["id"]: item["value"]})

    return fields_dict