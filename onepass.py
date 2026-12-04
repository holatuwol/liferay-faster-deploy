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

# If OP_SERVICE_ACCOUNT_TOKEN is set, the 1Password CLI authenticates as that
# service account instead of as the signed-in user (for example, when running
# as a cronjob), and OP_SERVICE_ACCOUNT_VAULT names the vault that every item
# is read from, since service accounts can only read from vaults they are
# explicitly given access to.

def _get_service_account_vault():
    vault = os.environ.get('OP_SERVICE_ACCOUNT_VAULT', '')

    if len(vault) == 0:
        return None

    return vault

def _op(cmd, args):
    op_binary = shutil.which('op')
    env = os.environ.copy()

    if op_binary is None:
        op_binary = _get_windows_binary()

        # Environment variables are only passed from WSL to Windows binaries
        # if they are listed in WSLENV

        if op_binary is not None and len(env.get('OP_SERVICE_ACCOUNT_TOKEN', '')) > 0:
            wslenv = [x for x in env.get('WSLENV', '').split(':') if len(x) > 0]
            env['WSLENV'] = ':'.join(wslenv + ['OP_SERVICE_ACCOUNT_TOKEN'])

    assert op_binary is not None, 'Missing 1Password CLI'

    pipe = Popen([op_binary, cmd] + list(args), stdout=PIPE, stderr=DEVNULL, env=env)
    out, _ = pipe.communicate()
    return out.decode("UTF-8", "replace").strip()


def item(uuid, fields):
    args = ["get", uuid, "--reveal", "--format", "json", "--fields", fields]

    vault = _get_service_account_vault()

    if vault is not None:
        args += ["--vault", vault]

    data = _op("item", args)

    fields_dict = defaultdict(str)

    assert len(data) > 0, 'Unable to find 1Password item %s%s' % (uuid, '' if vault is None else ' in vault %s' % vault)

    if data[0] == "[":
        fields_dict.update({item["id"]: item["value"] for item in json.loads(data)})
    else:
        item = json.loads(data)
        fields_dict.update({item["id"]: item["value"]})

    return fields_dict