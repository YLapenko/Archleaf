@echo off
chcp 65001 > nul
echo Синхронизация статей из Obsidian...

robocopy "D:\Clouds\YandexDisk\Obsidian\Vault\Leaf_Public" "E:\Project_Quartz\content" /MIR /XD .obsidian .trash

echo Отправка обновлений на GitHub...
cd /d "E:\Project_Quartz"
git add .
git commit -m "Update content"
git push

echo Готово! Через 1-2 минуты сайт обновится на GitHub Pages.
pause
