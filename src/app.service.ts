import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Família Tomás</title>
    <link rel="stylesheet" href="./styles/style.css">


</head>
<body>
    <header>
        <div>
            <img src="../public/assets/logo.png" alt="Logo da imagem">
            <!-- FAMÍLIA TOMÁS -->
        </div>
        <nav>
            <ul>
                <li>HOME</li>
                <li>hISTÓRIAS</li>
                <li>PROJECTOS</li>
                
            </ul>
        </nav>
    </header>
    <main>

    </main>
    <footer>

    </footer>
</body>
</html>`;
  }
}
