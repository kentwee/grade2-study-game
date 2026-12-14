# 二年级学习游戏

一个给二年级小朋友的学习小游戏：小岛上走一走，打怪做数学、语文、英语题，挣金币布置家。
名字和进度只存在自己电脑的浏览器里，不用账号，不联网传任何东西。

## 长什么样

![小岛：拖着摇杆走，去数学、语文、英语](screenshots/island.jpg)

| 打怪做题 | 数学火山 |
|---|---|
| ![打怪做题](screenshots/battle.jpg) | ![数学火山](screenshots/math.jpg) |

| 语文森林 | 英语海岛 |
|---|---|
| ![语文森林](screenshots/chinese.jpg) | ![英语海岛](screenshots/english.jpg) |

开头可以选男孩（拿剑）或女孩（拿魔法棒）。

## 给帮忙安装的智能体

1. 把这个仓库拉到用户电脑上一个固定的文件夹（例如“文稿/二年级学习游戏”）。
2. 确认有 Python 3（Mac 用 `python3 --version`，Windows 用 `py --version`）；没有就先帮用户装。
3. 启动：Mac 双击 `start.command`，Windows 双击 `start.bat`。浏览器会打开 http://localhost:8931 。
4. 给用户在桌面放一个能双击启动的入口。
5. 打开后确认：能看到小岛，点题目页的 🔊 有声音。

注意：端口固定用 8931，并且每次用同一个浏览器打开，否则看到的是新存档。
iPad 要玩：电脑和 iPad 连同一个 WiFi，运行 `python3 serve.py --lan`，按屏幕上的地址打开（iPad 上是另一份存档）。
备份进度：打开 http://localhost:8931/dad/ 。更新游戏：`git pull` 后重新启动，进度还在。

## 说明

题目里引用的课本内容版权归原出版社所有，本项目只供家庭学习使用，不做商业用途；权利人提出即删除。
