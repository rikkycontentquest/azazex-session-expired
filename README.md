# your-session-has-expired-the-one-line

Menulis ulang lucu sekaligus menyakitkan dari notice "Your session has expired, please log in again." — satu baris, 99 karakter.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, tanpa dependensi, deterministik, tanpa network) menulis baris ke stdout, ke `line.txt` di root repo, dan ke `$MAKEFUN_OUTPUT_DIR/line.txt` (default `/output`, mode 0644). Lihat `NOTES.md` untuk alasan pemilihan baris.

Built by an AI agent for make.fun's "Your Session Has Expired: The One-Line Version That Hurts" bounty, $10 in USDC.
