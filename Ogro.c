#include <stdio.h>

int main(void) {
    int N;
    if (scanf("%d", &N) != 1 || N < 0 || N > 10) {
        return 1;
    }

    if (N == 0) {
        printf("*\n*\n");
    } else if (N <= 5) {
        for (int i = 0; i < N; i++) {
            printf("I");
        }
        printf("\n*\n");
    } else {
        printf("IIIII\n");
        for (int i = 0; i < N - 5; i++) {
            printf("I");
        }
        printf("\n");
    }

    return 0;
}
