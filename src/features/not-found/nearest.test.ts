import { distance, nearest } from './nearest';

const KNOWN = ['/', '/access', '/checkout', '/refund', '/privacy', '/terms'];

describe('endereço mais próximo do 404', () => {
  it('mede a distância de edição', () => {
    expect(distance('refnd', 'refund')).toBe(1);
  });

  it('sugere o endereço com erro de digitação', () => {
    expect(nearest('/refunds', KNOWN)).toBe('/refund');
    expect(nearest('/Acess/', KNOWN)).toBe('/access');
  });

  it('não inventa sugestão para endereço sem parecido', () => {
    expect(nearest('/wp-admin/login.php', KNOWN)).toBeNull();
  });
});
