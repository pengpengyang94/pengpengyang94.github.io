---
postSlug: linux-environment-variables
order: 14
title: "Understanding Linux Environment Variables"
description: "This post is mainly a record of my personal understanding of environment variables in Linux and how to configure the related parameters."
date: 2020-05-03
category: "Linux & environments"
lang: en
draft: false
---
This post is mainly a record of my personal understanding of environment variables in Linux and how to configure the related parameters.

## Environment variables

After you install a program in Linux, typing its name alone will not invoke it. One option is to enter the full path to the program; the other is to add the program's path to the system's environment variables, after which you can call it directly from the command line by name.
Windows also has environment variables, but its graphical interface greatly reduces the need to understand the concept. As a result, Linux environment variables can be confusing when you first encounter them.

## Linux system environment variable configuration files

**/etc/profile**
The first file the operating system uses to customize the user environment at login. This file sets up environment information for every user on the system and is executed when a user logs in for the first time.

**/etc /environment**
The second file the operating system uses at login. Before reading your own .profile, the system sets the environment variables from the environment file.

**~/.profile**
The third file used at login is .profile. Each user can use this file to enter shell information specific to themselves. When a user logs in, this file is executed only once! It sets some default environment variables and executes the user's **.bashrc** file.

**/etc/bashrc**
This file is executed for every user running a bash shell. It is read when a bash shell is opened.

**~/.bashrc**
Contains bash information specific to the current user's bash shell. It is read at login and each time a new shell is opened.

## Order in which Linux reads the configuration files

1.**When** logging in to graphical mode: /etc/profile → ~/.bashrc
2.After logging in to graphical mode, **when** you open a terminal: /etc/bash.bashrc → ~/.bashrc
3.When logging in from the command line: /etc/bash.bashrc → ~/.bashrc_profile
4.When another user uses su to switch to that user, there are two cases:
① **With** the -l/-login option (for example, su -l root), the read order is: /etc/bash.bashrc → /etc/profile → ~/.bashrc_profile
② **Without** the -l/-login option (for example, su root), the read order is: /etc/bash.bashrc → ~/.bashrc

## How to set environment variables in Linux

### 1. The .profile or .bashrc file in the user's home directory (recommended for non-root users)

```shell
# Run the following commands after logging in as the user
# Add the installed cellranger to .bashrc
echo 'export PATH="/home/devdata/Software/biosoft/cellranger-3.0.2:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

### 2. The profile file in a system directory (use with caution)

```shell
# Add the zUMIs path to the profile file in the system's etc directory
echo 'export PATH="/home/devdata/Software/soft/zUMIs:$PATH"' >> /etc/profile
source /etc/profile
## After root makes the change, all users can use it ##
```

### 3. The environment file in a system directory (use with caution)

```shell
# Add the cellranger path to the environment file in the system's etc directory
# After opening the environment file in vim
vim /etc/environment
# Make the following change to the path
PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/home/devdata/Software/soft/cellranger-3.0.2"
source /etc/environment
## After root makes the change, all users can use it ##
```

Note that you **cannot** use `export PATH=` to add environment variables. Doing so prevents the system from finding the original environment variables and produces the error `-bash: XX: No such file or directory`. The solution is as follows:

```shell
# Set a temporary variable (it will be lost after a reboot or a new login)
export PATH=/usr/local/sbin:/usr/local/bin:/sbin:/bin:/usr/sbin:/usr/bin:/root/bin

vim /etc/environment
# Remove the export PATH= portion from /etc/environment
source /etc/environment
```

## Personal settings

Add the following code to your `~/.bashrc` for personal customization:

```shell
## personal set
# set work path
cd [work path]
# set command
alias ee='exit'
# set color val
GREEN="\[\e[32;1m\]"
BLUE="\[\e[36;1m\]"
WHITE="\[\e[37;1m\]"
BLACK="\[\e[30;1m\]"
RED="\[\e[31;1m\]"
YELLOW="\[\e[33;1m\]"
PURPLE="\[\e[35;1m\]"
DARK_GREEN="\[\e[36;1m\]"
CLEAR="\[\e[0m\]"

_JOB_="\j"
_FILECOUNT_="Files: \$(/bin/ls -1 | /usr/bin/wc -l | /bin/sed 's: ::g')"
_HISTORY_="\!"
_DATE_="\$(/bin/date)"
_CLOCK_="\t"
_SIZE_="Size: \$(/bin/ls -lah | /usr/bin/head -n 1 | /usr/bin/cut -d ' ' -f 2)"
_PATH_="\$(pwd)"
_GIT_BASH_="\$(git branch --no-color 2> /dev/null | sed -e '/^[^*]/d' -e 's/* \(.*\)/(\1)/')"

# set PS1
export PS1="$RED\u$BLUE@$YELLOW\h $GREEN$_PATH_ $RED$_GIT_ $WHITE\d \A ${BLUE} forstart\n$CLEAR$"
```

<img src="/images/blog/linux-environment-variables/14-1.png" width="550" height="87" alt="Add the following code to your ~/.bashrc for personal customization: (Figure 14-1)" loading="lazy" decoding="async" />

----

References:
[Setting environment variables in Linux](https://www.cnblogs.com/Joans/p/7760378.html)
[How to fix basic Linux commands that don't work](https://blog.csdn.net/zwmnhao1980/article/details/75299070)
