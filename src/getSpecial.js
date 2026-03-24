export default function getSpecial(character = {}) {
  const { special = [] } = character;   // деструктуризация с default-значением

  return special.map(({ 
    id, 
    name, 
    icon, 
    description = 'Описание недоступно' 
  }) => ({
    id,
    name,
    icon,
    description,
  }));
}