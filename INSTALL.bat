@echo off
chcp 65001 >nul
echo.
echo  ======================================
echo   RESERVIA - Installation Windows
echo  ======================================
echo.

:: Renommer les dossiers dynamiques Next.js (incompatibles avec Windows Explorer)
echo [1/5] Restauration des dossiers Next.js...

if exist "src\app\api\auth\__catch_nextauth__" (
    rename "src\app\api\auth\__catch_nextauth__" "[...nextauth]"
    echo      OK - [...nextauth]
)
if exist "src\app\api\destinations\__id__" (
    rename "src\app\api\destinations\__id__" "[id]"
    echo      OK - destinations/[id]
)
if exist "src\app\api\reservations\__id__" (
    rename "src\app\api\reservations\__id__" "[id]"
    echo      OK - reservations/[id]
)
if exist "src\app\destinations\__id__" (
    rename "src\app\destinations\__id__" "[id]"
    echo      OK - destinations/[id] page
)

echo.
echo [2/5] Installation des dependances npm...
call npm install
if %errorlevel% neq 0 (
    echo ERREUR: npm install a echoue
    pause
    exit /b 1
)

echo.
echo [3/5] Creation de la base de donnees SQLite...
call npx prisma db push
if %errorlevel% neq 0 (
    echo ERREUR: prisma db push a echoue
    pause
    exit /b 1
)

echo.
echo [4/5] Insertion des donnees de demonstration...
call node prisma/seed.js
if %errorlevel% neq 0 (
    echo ERREUR: seed a echoue
    pause
    exit /b 1
)

echo.
echo [5/5] Lancement du serveur de developpement...
echo.
echo  ======================================
echo   Reservia demarre sur localhost:3000
echo   Comptes demo :
echo     admin@reservia.com / admin123
echo     demo@reservia.com  / user123
echo  ======================================
echo.
call npm run dev
