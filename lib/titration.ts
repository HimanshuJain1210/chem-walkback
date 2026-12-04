/** Exact pH (charge balance) for 50 mL 0.10 M weak acid, pKa 4.74, titrated with 0.10 M NaOH. */
export function titrationPH(vBase: number, pKa = 4.74, c0 = 0.1, v0 = 50, cb = 0.1, kw = 1e-14) {
  const Ka = 10 ** -pKa;
  const vt = v0 + vBase;
  const ca = (c0 * v0) / vt;
  const na = (cb * vBase) / vt;
  const f = (h: number) => na + h - (ca * Ka) / (Ka + h) - kw / h;
  let lo = -14, hi = 0; // log10 [H+]
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (f(10 ** mid) > 0) hi = mid;
    else lo = mid;
  }
  return -(lo + hi) / 2;
}

