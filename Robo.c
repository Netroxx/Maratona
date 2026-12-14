#include <stdio.h>

static int mapa[1002][1002];

int main(void) {
    int L, C, A, B;
    if (scanf("%d %d", &L, &C) != 2) {
        return 1;
    }
    if (scanf("%d %d", &A, &B) != 2) {
        return 1;
    }

    for (int i = 1; i <= L; i++) {
        for (int j = 1; j <= C; j++) {
            scanf("%d", &mapa[i][j]);
        }
    }

    int linha = A;
    int coluna = B;
    const int dLinha[4] = {-1, 0, 1, 0};  // Norte, Leste, Sul, Oeste
    const int dColuna[4] = {0, 1, 0, -1};

    // Percorre os ladrilhos pretos adjacentes sem revisitar posições
    while (1) {
        mapa[linha][coluna] = 0; // Marca como visitado
        int moveu = 0;

        for (int d = 0; d < 4; d++) {
            int proxLinha = linha + dLinha[d];
            int proxColuna = coluna + dColuna[d];

            if (proxLinha >= 1 && proxLinha <= L &&
                proxColuna >= 1 && proxColuna <= C &&
                mapa[proxLinha][proxColuna] == 1) {
                linha = proxLinha;
                coluna = proxColuna;
                moveu = 1;
                break;
            }
        }

        if (!moveu) {
            break;
        }
    }

    printf("%d %d\n", linha, coluna);
    return 0;
}
