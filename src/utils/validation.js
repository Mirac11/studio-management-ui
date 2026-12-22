// Arayüz doğrulaması: istek göndermeden önce hatalı girişi yakalar.
// Aynı kurallar API'de de vardır (InputRules.cs); arayüz yalnızca kullanıcıyı erken uyarır.
export function validateName(value, label = 'Ad') {
  const trimmed = (value ?? '').trim();
  if (trimmed.length === 0) return `${label} boş olamaz.`;
  if (trimmed.length < 2) return `${label} en az 2 karakter olmalıdır.`;
  if (trimmed.length > 100) return `${label} en fazla 100 karakter olabilir.`;
  return '';
}

export function validateMoney(value, label = 'Tutar', { allowZero = true } = {}) {
  if (value === '' || value === null || value === undefined) return `${label} zorunludur.`;
  const number = Number(value);
  if (Number.isNaN(number)) return `${label} sayı olmalıdır.`;
  if (number < 0 || (!allowZero && number === 0)) return `${label} 0'dan büyük olmalıdır.`;
  if (number > 1000000) return `${label} en fazla 1.000.000 olabilir.`;
  if (Math.round(number * 100) !== number * 100) return `${label} en fazla iki ondalık basamaklı olabilir.`;
  return '';
}

export function validateTime(value) {
  if (!/^([01]\d|2[0-3])\.[0-5]\d$/.test(value ?? '')) return 'Saat SS.dd biçiminde olmalıdır; örnek: 17.00.';
  return '';
}
