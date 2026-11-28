/**
 * FOTOS DE DEMONSTRAÇÃO (banco gratuito Pexels, https://www.pexels.com/license/).
 * São ilustrativas: não mostram os produtos da loja.
 * Uma foto em `public/fotos/<id>.jpg` substitui automaticamente a do mesmo item.
 */
const pexels = (path: string) => `https://images.pexels.com/photos/${path}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const DEMO_PHOTOS: Record<string, string> = {
  // https://www.pexels.com/photo/19247575/
  classico: pexels("19247575/pexels-photo-19247575"),
  // https://www.pexels.com/photo/18713424/
  "cheddar-bacon": pexels("18713424/pexels-photo-18713424/free-photo-of-close-up-of-cheeseburger"),
  // https://www.pexels.com/photo/1893557/
  gorgonzola: pexels("1893557/pexels-photo-1893557"),
  // https://www.pexels.com/photo/19247562/
  "smash-simples": pexels("19247562/pexels-photo-19247562"),
  // https://www.pexels.com/photo/19259149/
  "smash-triplo": pexels("19259149/pexels-photo-19259149"),
  // https://www.pexels.com/photo/38896820/
  "combo-classico": pexels("38896820/pexels-photo-38896820"),
  // https://www.pexels.com/photo/14709726/
  "combo-smash": pexels("14709726/pexels-photo-14709726"),
  // https://www.pexels.com/photo/3727185/
  "batata-canoa": pexels("3727185/pexels-photo-3727185"),
  // https://www.pexels.com/photo/17429243/
  "batata-cheddar": pexels("17429243/pexels-photo-17429243/free-photo-of-fries-with-melted-cheese-and-bacon-served-in-paper-cone"),
  // https://www.pexels.com/photo/7429792/
  refrigerante: pexels("7429792/pexels-photo-7429792"),
  // https://www.pexels.com/photo/6412586/
  suco: pexels("6412586/pexels-photo-6412586"),
  // https://www.pexels.com/photo/327090/
  agua: pexels("327090/pexels-photo-327090"),
};
