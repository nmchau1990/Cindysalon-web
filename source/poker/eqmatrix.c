// Equity all-in preflop 169x169 (Monte Carlo, 400k van/cap). gcc -O3 -march=native -fopenmp eqmatrix.c -o eq && ./eq > ../../poker/eq.js
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
static uint16_t top5[8192]; static uint8_t st[8192];
static inline int hi(int x){return 31-__builtin_clz(x);}
static int ev(const int*c){int s[4]={0};for(int i=0;i<7;i++)s[c[i]&3]|=1<<(c[i]>>2);
 int a=s[0],b=s[1],d=s[2],e=s[3],g1=a|b|d|e,g2=(a&b)|(d&e)|((a|b)&(d|e)),g3=((a&b)&(d|e))|((d&e)&(a|b)),g4=a&b&d&e;
 for(int i=0;i<4;i++)if(__builtin_popcount(s[i])>=5){ if(st[s[i]])return 8<<20|st[s[i]]; return 5<<20|top5[s[i]];}
 if(g4){int q=hi(g4);return 7<<20|q<<4|hi(g1&~(1<<q));}
 if(g3){int t=hi(g3);int r=g2&~(1<<t);if(r)return 6<<20|t<<4|hi(r);}
 if(st[g1])return 4<<20|st[g1];
 if(g3){int t=hi(g3);int r=g1&~(1<<t);int k=hi(r);r&=~(1<<k);return 3<<20|t<<8|k<<4|hi(r);}
 if(g2){int p=hi(g2);int r=g2&~(1<<p);if(r){int q=hi(r);return 2<<20|p<<8|q<<4|hi(g1&~(1<<p)&~(1<<q));}
  r=g1&~(1<<p);int k=hi(r);r&=~(1<<k);int l=hi(r);r&=~(1<<l);return 1<<20|p<<12|k<<8|l<<4|hi(r);}
 return top5[g1];}
static int combos(int h,int o[][2]){int r=h/13,c=h%13,n=0;int x=12-r,y=12-c; // hang r cot c; r<c suited
 for(int i=0;i<4;i++)for(int j=0;j<4;j++){ if(r==c){if(i<j){o[n][0]=x*4+i;o[n++][1]=x*4+j;}} else if(r<c){if(i==j){o[n][0]=x*4+i;o[n++][1]=y*4+j;}} else if(i!=j){o[n][0]=x*4+i;o[n++][1]=y*4+j;}}
 return n;}
int main(){for(int m=0;m<8192;m++){int r=m,t=0,n=0;while(r&&n<5){int k=hi(r);t|=1<<k;r&=~(1<<k);n++;}top5[m]=t;st[m]=0;
  for(int h=12;h>=4;h--)if(((m>>(h-4))&31)==31){st[m]=h;break;} if(!st[m]&&(m&0x100F)==0x100F)st[m]=3;}
 static int out[169][169];const int N=400000;
 #pragma omp parallel for schedule(dynamic)
 for(int a=0;a<169;a++){uint64_t s=88172645463325252ULL^((uint64_t)(a+1)*0x9E3779B97F4A7C15ULL);int A[12][2],B[12][2];int na=combos(a,A);
  for(int b=a;b<169;b++){int nb=combos(b,B);long w=0;
   for(int k=0;k<N;k++){
    #define R (s^=s<<13,s^=s>>7,s^=s<<17,(uint32_t)(s>>32))
    int *p,*q;do{p=A[((uint64_t)R*na)>>32];q=B[((uint64_t)R*nb)>>32];}while(p[0]==q[0]||p[0]==q[1]||p[1]==q[0]||p[1]==q[1]);
    uint64_t u=1ULL<<p[0]|1ULL<<p[1]|1ULL<<q[0]|1ULL<<q[1];int x[7],y[7];for(int i=0;i<5;){int c=((uint64_t)R*52)>>32;if(u>>c&1)continue;u|=1ULL<<c;x[i]=y[i]=c;i++;}
    x[5]=p[0];x[6]=p[1];y[5]=q[0];y[6]=q[1];int e=ev(x),f=ev(y);w+=e>f?2:e==f;}
   int v=(int)(w*5000.0/N+.5);if(a==b)v=5000;out[a][b]=v;out[b][a]=10000-v;}}
 // tam giac tren, 2 byte big-endian, base64
 static unsigned char buf[40000];int n=0;for(int a=0;a<169;a++)for(int b=a;b<169;b++){buf[n++]=out[a][b]>>8;buf[n++]=out[a][b]&255;}
 const char*T="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";while(n%3)buf[n++]=0;
 printf("self.EQ64='");for(int i=0;i<n;i+=3){int v=buf[i]<<16|buf[i+1]<<8|buf[i+2];printf("%c%c%c%c",T[v>>18],T[v>>12&63],T[v>>6&63],T[v&63]);}printf("';\n");
 fprintf(stderr,"AA-KK %d AKs-QQ %d AKo-22 %d JTs-AKo %d\n",out[0][14],out[1][28],out[13][168],out[4*13-0-13+4][13]);}
