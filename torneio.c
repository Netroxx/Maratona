#include <stdio.h>

int main(void) {
    char result[6];
    int vitoria = 0;

    for (int i = 0; i < 6; i++) {
        if (scanf(" %c", &result[i]) != 1) {
            return 1;
        }
        if (result[i] == 'V' || result[i] == 'v') {
            vitoria++;
        }
    }

    if (vitoria >= 5) {
        printf("1\n");
    } else if (vitoria >= 3) {
        printf("2\n");
    } else if (vitoria >= 1) {
        printf("3\n");
    } else {
        printf("-1\n");
    }

    return 0;
}
