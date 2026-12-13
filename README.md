# Neuroinklusiivinen ostoslistasovellus ADHD - käyttäjälle.

## Sisällysluettelo

- [Työn aihe](#työn-aihe)
- [Sovelluksen kuvaus](#sovelluksen-kuvaus)
- [Vaatimusmäärittely](#vaatimusmäärittely)
- [Tekoälyn käytöstä](#tekoälyn-käytöstä)
- [Sovelluksen käyttöönotto](#sovelluksen-käyttöönotto)
- [Toteutuksen raportointi](#toteutuksen-raportointi)
  - [Käytetyt tekniikat ja kansiorakenne](#käytetyt-tekniikat-ja-kansiorakenne)
  - [Tietokantarakenne](#tietokantarakenne)
  - [Ostoslistojen hakeminen
    tietokannasta](#ostoslistojen-hakeminen-tietokannasta)
  - [Ostoslistan luominen](#ostoslistan-luominen)
  - [Ostoslistan poistaminen](#ostoslistan-poistaminen)
    - [Muut ostoslistatoiminnot](#muut-ostoslistatoiminnot)
  - [Siirtyminen ostoslistaan](#siirtyminen-ostoslistaan)
  - [Ostoslistan sisällön tarkastelu](#ostoslistan-sisällön-tarkastelu)
  - [Ostoslistan sisällön muokkaus](#ostoslistan-sisällön-muokkaus)
  - [Lisäysnäkymä](#lisäysnäkymä)
  - [Reseptin tallentaminen tietokantaan](#reseptin-tallentaminen-tietokantaan)
  - [Reseptin lisääminen ostoslistaan](#reseptin-lisääminen-ostoslistaan)
  - [Reseptin poistaminen tietokannasta](#reseptin-poistaminen-tietokannasta)

## Työn aihe.

Aikuisiällä todetun keskittymisen -ja tarkkaavuuden häiriön takia olen havainnut
viikoittaisten ruokaostosten olevan minulle usein työlästä. Monen eri annoksen
ja niihin kuuluvien ainesosien muistaminen on usein hankalaa ja lisäksi meluisa
ja kiireinen ympäristö lisäävät ostosreissun aiheuttamaa kognitiivista
kuormitusta. Tämän helpottamiseksi olen testannut erinäisiä
ostoslistasovelluksia, mutta harmikseni olen havainnut niiden
neuroinklusiivisuudessa olevan selkeitä puutteita. Tästä syystä päätin kurssin
harjoitustyössä luoda oman ostoslistasovellukseni, joka sopii erityisesti
ADHD-käyttäjälle.

## Sovelluksen kuvaus

Olen usein kironnut sitä, että testaamissani ostoslistasovelluksissa jokainen
aineosa tulee merkitä listaan yksitellen. Tämän takia yksittäiset tuotteet
pääsevät helposti unohtumaan listasta ja joudun tekemään ylimääräisiä
kauppareissuja, jotka johtavat hukattuun aikaan ja helposti myös ylimääräiseen
rahanmenoon.

Oman ostoslistasovellukseni päätarkoituksena onkin se, että yksittäisten
tuotteiden sijaan käyttäjä voi rakentaa listan myös annoksina, jolloin
unohdusten riski on pienempi ja käytön kognitiivinen kuormitus vähenee.

## Vaatimusmäärittely.

Toteutukseen jäi valitettavan vähän aikaa, joten pitääkseni työni
johdonmukaisena määrittelin sovelluksen ensimmäiseen versioon vain pakolliset ja
tärkeät vaatimukset. Lisävaatimuksia voidaan määrittää jatkokehityksen
yhteydessä. Ensimmäisessä versiossa välttämätöntä on toteuttaa vain pakolliset
vaatimukset. Tärkeät vaatimukset voidaan toteuttaa vain osittain tai jättää
tekemättä, mikäli aika ei riitä. MVP-versiossa riittää myös, että pakolliset
toiminnot ovat jollain tapaa suoritettavissa ja käytön johdonmukaisuutta hiotaan
sovelluksen seuraavissa versioissa.

Raportissani käyn läpi sovelluksen pakolliset toiminnot, mutta pyrin
mainitsemaan myös, mikäli olen toteuttanut muita toimintoja. Koska toteutus on
varsin laaja, en käy niitä läpi tarkemmin, jotta raportin luettavuus ei kärsisi.

**Vaatimus 1 / Sovelluksen näkymät / Pakollinen**
Sovellus sisältää kolme näkymää, jotka ovat etusivu, ostoslista ja lisäyssivu.
Etusivulla näytetään käyttäjän tallentamat ostoslistat, ostoslistasivulla
yksittäisen ostoslistan tiedot ja lisäyssivulla tuotteen lisääminen listaan.

**Vaatimus 2 / Ostoslistojen lisääminen ja poistaminen/ Pakollinen**
Käyttäjän tulee pystyä luomaan useampi ostoslista, jotka näytetään sovelluksen
etusivulla. Ostoslistaa painamalla hän pääsee tarkastelemaan valitsemaansa
listaan lisättyjä tuotteita. Käyttäjän tulee voida myös poistaa tallentamansa
ostoslista.

**Vaatimus 3 / Reseptien luominen / Pakollinen**
Käyttäjä voi luoda uuden reseptin ja lisätä siihen useita tuotteita. Jokaiselle
tuotteelle voidaan asettaa määrä ja yksikkö. Resepti ja siihen kuuluvat ainekset
tallennetaan tietokantaan, josta käyttäjä voi valita tallennettavan reseptin
lisättäväksi ostoslistalle.

**Vaatimus 4 / Reseptin lisääminen ostoslistaan/ Pakollinen**
Käyttäjä voi lisätä reseptin ostoslistalle, jolloin myös kaikki sen ainesosat
lisätään automaattisesti ostoslistaan. Jokainen ainesosa säilyttää tiedon siitä,
mihin reseptiin se kuuluu. Reseptin nimi näytetään ostoslistalla aineosien
yhteydessä. Sovelluksen ensimmäisessä versiossa sama tuote saa esiintyä usealla
rivillä, jos se kuuluu useampaan ostoslistaan litättyyn reseptiin.

**Vaatimus 5 / Ostoslistan sisällön näyttäminen / Pakollinen**
Ostoslistanäkymässä näytetään kaikki siihen lisätyt tuotteet. Jokaisesta
tuotteesta näytetään nimi, määrä ja yksikkö. Reseptistä peräisin olevien
tuotteiden yhteydessä näytetään reseptin nimi. Saman tuotteen voi sovelluksen
ensimmäisessä versiossa näyttää toistuvasti usealla eri rivillä, jos se kuuluu
useampaan reseptiin tai jos se on lisätty useita kertoja yksittäisenä tuotteena.

**Vaatimus 6 / Reseptien muokkaus / Tärkeä**
Käyttäjä voi muokata tai poistaa lisäämiänsä reseptejä. Tämä on tärkeä toiminto,
mutta ei pakollinen sovelluksen ensimmäiseen versioon. Se toteutetaan siis vain
silloin, jos aika riitää.

**Vaatimus 7 / Yksittäisten tuotteiden lisääminen / Tärkeä**
Käyttäjä voi lisätä ostoslistaan myös yksittäisiä tuotteita, jotka eivät kuulu
reseptiin. Tämä ei ole pakollinen sovelluksen ensimmäiseen versioon, mutta
toteutetaan, jos aika riittää.

**Vaatimus 8 / tuotteen poistaminen ostoslistasta / Tärkeä**
Käyttäjä voi poistaa tuotteen ostoslistasta painamalla sen nimen vieressä olevaa
checkbox-ikonia. Tämä ei ole pakollinen sovelluksen ensimäiseen versioon.

## Tekoälyn käytöstä

Tekoälyä (GitHub Copilot) on käytetty työssä ensisijaisesti käsitteiden
selventämiseen, koodin kommentointiin ja neuvojen hakemiseen. Pyrin pyytämään
apua sanallisesti, mutta muutamassa kohdassa olen joutunut turvautumaan tekoälyn
kirjoittamaan koodiin. Ilmoitan näistä erikseen jokaisen raportoidun aihealueen
lopussa olevissa erityishuomioissa.

**HUOMIO**: Käyttöliittymän ulkoasu on lähes kokonaan muotoiltu tekoälyn avulla.
Kirjoitin JSX-rakenteen aluksi itse ja pyysin tekoälyä siistimään asettelua ja
yhtenäistämään muotoilua. Koin tämän perustelluksi, koska käyttöliittymän
ulkoasu ei ollut olennainen ensimmäisen version toteutuksessa, mutta halusin
saada siitä kuitenkin jokseenkin siistin. Muotoilen käyttöliittymän tarkemmin
sovellusta jatkokehittäessäni.

## Sovelluksen käyttöönotto.

1. Kloonaa Projekti Githubista.
2. Asenna riippuvuudet suorittamalla _npm ci_ projektikansiossa.
3. Käynnistä sovellus komennolla _npx expo start_"\_

Avaa Expo Go puhelimessa ja skannaa terminaaliin ilmestyvä QR-koodi. Puhelimen
ja tietokoneen tulee yleensä olla samassa Wi-Fi-verkossa. Vaihtoehtoisesti
sovelluksen voi käynnistää komennolla _npx expo start --tunnel_, jolloin yhteys
avataan mobiiliverkon kautta.

SQLite-tietokanta ja sen taulut alustetaan automaattisesti sovelluksen
käynnistyessä. Erillistä tietokantapalvelinta tai manuaalista alustusta ei
tarvita; tiedot tallentuvat laitteen paikalliseen sovellustallennukseen.

# Toteutuksen raportointi

## Käytetyt tekniikat ja kansiorakenne.

Sovellus on toteutettu React Native, React Native- ja Expo tekniikoita
hyödyntäen. Näkymien reitityksessä on käytetty Expo Routeria.ja tiedot
tallennetaan paikalliseen SQLite-tietokantaan. Käyttöliittymän muotoilussa on
hyödynnetty React Native Paper-komponentteja. Testaukseen käytin Expo
Go-sovellusta.

Sovelluksen lähdekoodi sijaitsee **src**-kansiossa.

- **src/app/**-kansio sisältää reitit ja näkymien yhteisen asettelun.
- Käyttöliittymäkomponentit sijaitsevat **src/components**-kansiossa.
- **src/database/** sisältää tietokannan alustuksen sekä repositiot, joihin
  tietokantakyselyt on koottu.

## Tietokantarakenne

Tietokannan alustus on tehty **database.ts**-tiedostoon, johon määriteltiin
seuraavat tietokantataulut:

- **products** - Yksittäisten tuotteiden nimet ja yksilöivät tunnisteet
- **recipes** - Käyttäjän tallentamien reseptien nimet ja niiden yksilöivät
  tunnisteet.
- **recipe_ingredients** - reseptiin tallennettujen tuotteiden tiedot.
- **shopping_list** - ostoslistojen tiedot
- **shopping_list_items** - yksittäisen ostoslistan sisältämät tuotteet.

**products** ja **recipes** toimivat tuotekatalogina, joihin lisätyt tuotteet ja
reseptitiedot voidaan tallentaa.**recipe_ingredients** yhdistää reseptit
tuotteisiin ja tallentaa ainesosan määrät ja yksiköt. Ostoslistojen rivit
tallennetaan **shopping_list_items**-taulun. Tällöin tuotteen poistaminen
ostoslistasta ei poista sitä koko sovelluksen muistista ja tallennettuja tietoja
voidaan jatkokäyttää.

**HUOM** Tietokannan alustamisessa kysyin sanallista apua tekoälyltä. Kirjoitin
tämän pohjalta tietokantataulut ja pyysin tekoälyä tarkastamaan ja ehdottamaan
korjauksia. Lisäksi jouduin muuttamaan **shopping_list_items**-taulun rakennetta
ja päädyin usean epäonnistuneen yrityksen jälkeen toteuttamaan migraation
tekoälyllä. Koen kuitenkin hahmottavani nyt, miten migraatio toimii, vaikka
koodin kirjoittamisessa olikin hankaluuksia.

## Ostoslistojen hakeminen tietokannasta

Käyttäjän lisäämien ostoslistojen esittely ja hallinta toteutettiin
**FrontPage.tsx**-komponentissa, joka renderöidään sovelluksen etusivuna.
Komponentin käyttämät tietokantaoperaatiot on määritelty
**database/repositories/** kansiossa.

```TypeScript
import {
  getShoppingLists,
  createShoppingList,
  removeShoppingList,
  renameShoppingList,
} from "../database/repositories/shoppingListsRepository";
```

Käyttäjän lisäämät ostoslistat haetaan asynkronisella
**loadShoppingLists()**-funktiolla

```TypeScript
 async function loadShoppingLists() {
    try {
      const lists = await getShoppingLists(db);
      setShoppingLists(lists);
    } catch (error) {
      setError("Ostoslistojen lataus epäonnistui.");
    }
  }
```

**loadShoppingLists()** kutsuu **getShoppingLists()**-funktiota, joka hakee
SQLite-tietokannan **shopping_list**-taulun rivit niiden sisältämät sarakkeet.
Tietokantakysely asettaa ne laskevaan järjestykseen luontipäivämäärän mukaan.
Lopuksi listat tallennetaan **lists**-muuttujaan, minkä jälkeen ne asetetaan
**shoppingLists** tilan arvoksi.

```TypeScript
export const getShoppingLists = async (db: SQLiteDatabase): Promise<ShoppingListInterface[]> => {
    return db.getAllAsync<ShoppingListInterface>("SELECT * FROM shopping_list ORDER BY created_at DESC");
}
```

Funktion kutsuminen tapahtuu useEffect-hookissa, jolloin ostoslistat haetaan,
kun komponentti alustetaan. Hookin riippuvuudeksi on asetettu tietokantayhteys,
jolloin haku suoritetaan myös, jos kyseinen riippuvuus muuttuu.

```TypeScript
  useEffect(() => {
    // Load the saved shopping lists when this screen is opened.
    void loadShoppingLists();
  }, [db]);

```

Haetut ostoslistat renderöidään JSX-rakenteessa listaksi map()-metodin avulla.

```JSX
 <List.Item
                style={styles.listItemContainer}
                key={item.id}
                title={item.name}
                onPress={() => openSelectedList(item.id, item.name)}
                onLongPress={() =>
                  setListRenameDialog((prev) => ({
                    ...prev,
                    open: true,
                    listName: item.name,
                    id: item.id,
                  }))
                }
                right={() => (
                  <IconButton
                    icon="delete"
                    accessibilityLabel={`Poista ${item.name}`}
                    onPress={() =>
                      setListRemoveDialog({
                        open: true,
                        id: item.id,
                      })
                    }
                  />
```

## Ostoslistan luominen

Uusi ostoslista luodaan asynkronisella **saveNewShoppingList()**-funktiolla,
jota kutsutaan näytön alalaitaan sijoitetulla painikkeella.

```JSX
 <Button
          mode="contained"
          icon="plus"
          accessibilityLabel="Lisää ostoslista"
          style={styles.addListButton}
          contentStyle={styles.addListButtonContent}
          onPress={() => setListAddDialog((prev) => ({ ...prev, open: true }))}
        >
          Uusi ostoslista
        </Button>
```

Painike avaa dialogi-ikkunan, josta kutsutaan
**SaveNewShoppingList()**-funktiota.

```TypeScript
async function savenewShoppingList() {
    try {
      await createShoppingList(db, listAddDialog.listName);
      await loadShoppingLists();
      setListAddDialog((prev) => ({ ...prev, open: false, listName: "" }));
    } catch (error) {
      setError("Ostoslistan tallennus epäonnistui.");
    }
  }
```

**saveNewShoppingList** kutsuu **createShoppingList**-funktiota, jonka
parametreiksi välitetään tietokantayhteys ja dialog-ikkunasta saatu **listName**

```TypeScript

export const createShoppingList = async (db: SQLiteDatabase, name: string): Promise<void> => {
    const listName = name.trim();
    if (!listName) {
        throw new Error("Ostoslistan nimi ei voi olla tyhjä.");
    }
    await db.runAsync("INSERT INTO shopping_list (name) VALUES (?);", [listName]);

```

Jos jos funktiolle välitetty nimi ei ole tyhjä, niin siitä siistitään pois
ylimääräiset välilyönnit ja se tallennetaan **shopping_list**-tietokantatauluun.

**listName** välitetään JSX-rakenteen **Dialog.Action**-komponentin
painikkeessa.

```JSX
<Dialog.Actions>
            <Button
              mode="contained"
              accessibilityLabel="Tallenna uusi ostoslista"
              disabled={!listAddDialog.listName.trim()}
              onPress={() => void savenewShoppingList()}
            >
              Tallenna
            </Button>
```

Funktiokutsussa käytetään **void**-avainsanaa, koska funktion
palauttamaa**Promise**-arvoa ei kuulu käsitellä vielä kutsun yhteydessä.

## Ostoslistan poistaminen

Ostoslista poistetaan asynkronisella **removeExistingList()**-funktiolla.

```TypeScript
async function removeExistingList(id: number) {
    try {
      await removeShoppingList(db, id);
      setListRemoveDialog((prev) => ({ ...prev, open: false, id: null }));
      await loadShoppingLists();
    } catch (error) {
      setError("Listan poistaminen epäonnistui");
    }
  }
```

Funktio kutsuu **shoppingListRepository**-tiedostossa määriteltyä
**removeShoppingList()**-funktiota, jonka parametriksi välitetään poistettavaa
listaa vastaava **id**-arvo.

```TypeScript
export const removeShoppingList = async(db: SQLiteDatabase, id: number): Promise<void> =>{
    if(!id || id < 1){throw new Error("Virheellinen ostoslistan tunniste")}
    await db.runAsync("DELETE FROM shopping_list WHERE id = ?;", [id]);
}
```

Jos tunniste on kelvollinen, eli vähintään 1, tietokantakysely poistaa
**shopping_list**-taulusta tunnistetta vastaavan rivin.

Käyttöliittymässä poistaminen tapahtuu painamalla ostoslistariville lisättyä
ikonipainiketta.

```JSX
right={() => (
                  <IconButton
                    icon="delete"
                    accessibilityLabel={`Poista ${item.name}`}
                    onPress={() =>
                      setListRemoveDialog({
                        open: true,
                        id: item.id,
                      })
                    }
                  />
```

Painike välittää rivin tunnisteen arvoksi **listRemoveDialog**-tilamuuttujalle
ja asettaa sen **open**-arvoksi true, jolloin dialogi-ikkuna aukeaa.

```JSX
    <Dialog.Title>Vahvista poisto</Dialog.Title>
          <Dialog.Content>
            <Text>Haluatko varmasti poistaa ostoslistan?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              onPress={() =>
                setListRemoveDialog({
                  open: false,
                  id: null,
                })
              }
            >
              Peruuta
            </Button>
            <Button
              mode="contained"
              icon="delete"
              onPress={() => {
                if (listRemoveDialog.id !== null) {
                  void removeExistingList(listRemoveDialog.id);
                }
              }}
            >
              Poista
            </Button>
```

Dialogin **Poista**-painikkeen valitseminen kutsuu **removeExistingList()**
funktiota ja välittää sille poistettavan rivin id-arvon.

### Muut ostoslistatoiminnot

Toteutin myös ostoslistan uudelleennimeämisen, koska se oli työmäärältään varsin
pieni ja halusin lisäharjoitusta aiheesta. Käyttäjä voi nimetä ostoslistan
uudelleen painamalla listaelementin nimeä pitkään pohjassa. Pitkä painallus avaa
dialogi-ikkunan, jossa käyttäjä voi nimetä listan uudestaan. Dialogi-ikkunan
tekstikentässä käyttäjä voi syöttää uuden nimen tekstikenttään ja tallentaa sen
painikkeella. Uusi nimi asetetaan **renameExistingList()** ja
**renameShoppingList**-funktioiden avulla.

## Siirtyminen ostoslistaan

Sovelluksen navigointiasettelu on määritelty **\_layout.tsx**-tiedostossa.

```TSX
export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="shoppinglist.db" onInit={initializeDatabase}>
      <PaperProvider theme={MD3LightTheme}>
        <Stack screenOptions={{ headerShown: false }} />
      </PaperProvider>
    </SQLiteProvider>
  );
}
```

**Stack** luo navigaattorin, joka pitää kirjaa avatuista näkymistä ja Expo
Router luo itse varsinaiset reitit **src/app**-kansion tiedostoista. Kun uusi
näkymä avataan, se lisätään ns. "pinoon" edellisen näkymän päälle. Takaisin
palattaessa päällimmäinen näkymä poistuu pinosta ja käyttäjälle näytetään aiempi
näkymä. Tällöin aikaisempaa näkymää ei tarvitse ladata uudestaan.

Etusivun ostoslistarivin onPress()-käsittelijä kutsuu
**openSelectedList()**-funktiota, jonka arvoksi annetaan valitun listaelementin
tunniste ja nimi.

```JSX
 <List.Item
                style={styles.listItemContainer}
                key={item.id}
                title={item.name}
                onPress={() => openSelectedList(item.id, item.name)}
```

Funktio kutsuu router.push-metodia jonka avulla se navigoi reitille
**/shopping-list/[id]**.

```TypeScript

  const openSelectedList = (id: number, name: string) => {
    // Pass the list ID and name so the detail screen can display the selected list.
    router.push({
      pathname: "/shopping-list/[id]",
      params: { id: String(id), name },
    });
  };
```

**id** muutetaan tekstimuotoon ja lähetetään reittiparametrina ostoslistan nimen
kanssa. Expo Router yhdistää reitin tiedostoon
**src/app/shopping-list/[id].tsx**.

Hakasulkeisiin merkitty **[id].tsx** on reitin muuttuva osa, joka renderöi
ostoslistan sille välitetyn tunnistearvon perusteella. Esim, kun käyttäjä
valitsee listan, jonka tunniste on 1, reitiksi tulee **/shopping-list/1**. Näin
käyttöliittymässä näytetään vain valitun listan tiedot.

```TSX
export default function ShoppingListScreen() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const shoppingListId = Number(id);

  if (!Number.isInteger(shoppingListId) || shoppingListId < 1) {
    return <Text>Virheellinen ostoslistan tunniste.</Text>;
  }

  return (
    <ShoppingList shoppingListId={shoppingListId} shoppingListName={name} />
  );
}

```

reittitiedosto lukee sille välitetyt parametrit **useLocalSearchParams**-hookin
avulla, jossa **id** muutetaan numeroksi ja sen kelvollisuus tarkistetaan.
Lopuksi return-lause välittää tunnisteen ja nimen
**ShoppingList**-komponentilla, joka hakee **id**-arvoa vastaavan ostoslistan
tuotteet.

## Ostoslistan sisällön tarkastelu

Ostoslistan tietokantafunktiot on määritelty
**shoppingListItemsRepository.ts**-tiedostossa ja tuotu
**ShoppingList.tsx**-tiedostoon

```TypeScript
import {
  getShoppingListItem,
  removeShoppingListItem,
  type ShoppingListItem,
} from "../database/repositories/shoppingListsItemsRepository";
```

Ostoslistatuotteiden haku suoritetaan **useFocusEffect**-hookin sisässä. Tällä
tavoin haku tehdään aina, kun näkymä tulee aktiiviseksi. Esimerkiksi, kun
käyttäjä siirtyy ostoslistanäkymään.

```TypeScript
 useCallback(() => {
      let isActive = true;

      async function loadItems() {
        try {
          const listItems = await getShoppingListItem(db, shoppingListId);
          // Ignore results when this screen loses focus before the query completes.
          if (isActive) {
            setItems(listItems);
            setError(null);
          }
        } catch {
          if (isActive) {
            setError("Ostoslistan tuotteiden lataaminen epäonnistui.");
          }
        }
      }

      void loadItems();

      return () => {
        isActive = false;
      };
    }, [db, shoppingListId]),
  );
```

**void loadItems()** kutsuu käynnistää asynkronisen tuotteiden hakutoiminnon ja
**useCallback** muistaa funktion siihen asti, kunnes sen tietokantayhteys tai
ostoslistan tunniste muuttuvat. Tällä tavoin estetään vanhentuneen
tietokantahaun tuloksen päivittyminen käyttöliittymään.

Ostoslistatuotteiden haku toteutetaan **loadItems()**-funktiolla

```TypeScript
async function loadItems() {
      try {
        const listItems = await getShoppingListItem(db, shoppingListId);
        // Ignore results when this screen loses focus before the query completes.
        if (isActive) {
          setItems(listItems);
          setError(null);
        }
      } catch {
        if (isActive) {
          setError("Ostoslistan tuotteiden lataaminen epäonnistui.");
        }
      }
    }
```

funktion **try**-lohkossa kutsutaan repositiotiedostosta haettua
**getShoppingListItem()**-funktiota, joka hakee kaikki taulun
**shopping_list_items** rivit, joiden **shopping_list_id**-arvo vastaa sille
funktiokutsussa välitettyä arvoa. Haetut sarakkeet laitetaan akkosjärjestykseen
ja asetetaan muuttujan**listItems**-arvoksi.

```TypeScript
export const getShoppingListItem = async(db:SQLiteDatabase, shoppingListId: number):Promise<ShoppingListItem[]> => {
    return db.getAllAsync(
      `SELECT *
       FROM shopping_list_items
       WHERE shopping_list_id = ?
       ORDER BY product_name COLLATE NOCASE ASC`,
      shoppingListId,
    );
}
```

Tämän jälkeen **loadItems()** tarkistaa, että **isActive**-muuttujan arvo on
edelleen true. Muuttuja varmistaa, ettei tietokantahaun tulosta aseteta
käyttöliittymän tilaan, jos näkymä on ehtinyt menettää fokuksensa haun aikana.

Jos näkymä on edelleen aktiivinen, **setItems(listItems)** tallentaa haetut
tuotteet Reactin **items**-tilaan. Tämän seurauksena komponentti renderöidään
uudelleen ja ostoslistan sisältö päivitetään käyttöliittymään.

**items**-tilan sisällöstä muodostetaan käyttöliittymään lista map()-metodilla.

```JSX
 items.map((item) => (
              <List.Item
                style={styles.listItemContainer}
                key={item.id}
                title={item.product_name}
                onPress={() => setSelectedItem(item)}
                right={() => (
                  <IconButton
                    icon="cart-remove"
                    accessibilityLabel={`Poista ${item.product_name} ostoslistasta`}
                    disabled={selectedItem?.id !== item.id}
                    onPress={() => removeFromList(item.id)}
                  />
                )}
                description={`${item.quantity} ${item.unit}${
                  item.source_recipe_name ? ` / ${item.source_recipe_name}` : ""
                }`}
```

Listelementin kuvauksessa näytetään template-literal metodilla sen määrä, tyyppi
ja resepti, johon tuote kuuluu (jos tuote on lisätty reseptin kautta).

## Ostoslistan sisällön muokkaus

Kun käyttäjä painaltaa listaelementtiä, sen onPress()-käsittelijä asettaa
valitun elementin tilan **selectedItem** arvoksi. Tällöin listaelementin oikeaan
reunaan luotu ikonipainike aktivoituu.

```JSX
<List.Item
                style={styles.listItemContainer}
                key={item.id}
                title={item.product_name}
                onPress={() => setSelectedItem(item)}
                right={() => (
                  <IconButton
                    icon="cart-remove"
                    accessibilityLabel={`Poista ${item.product_name} ostoslistasta`}
                    disabled={selectedItem?.id !== item.id}
                    onPress={() => removeFromList(item.id)}

```

Ikonipainikkeen painaltaminen kutsuu **removeFromList()**-funktiota, jolle
välitetään valitun listaelementin **id**-tunniste.

```TypeScript
async function removeFromList(id: number) {
    try {
      await removeShoppingListItem(db, id);
      const updatedItems = await getShoppingListItem(db, shoppingListId);
      setItems(updatedItems);
    } catch (error) {
      setError("Tuotteen poistaminen epäonnistui");
    }
  }
```

Funktio kutsuu ensin **removeShoppingListItem()**-funktiota, jolle välitetään
tietokantayhteys **db** ja poistettavan listaelementin **id**-tunniste.
**await** odottaa, että tuotteen poistaminen tietokannasta on suoritettu.

```TypeScript
export const removeShoppingListItem = async(db:SQLiteDatabase, id:number) : Promise<void> => {
    if(!Number.isInteger(id) || id < 1) {throw new Error ("Virheellinen tuotteen tunniste.")}
    const result = await db.runAsync(`DELETE FROM shopping_list_items WHERE id = ?`, [id])
    if(result.changes === 0){throw new Error ("Poistettavaa tuotetta ei löytynyt")}
}
```

**removeShoppingListItem** tarkistaa tunnisteen oikeellisuuden ja poistaa
**shopping_list_items**-taulusta sen rivin, jonka tunniste vastaa välitettyä
**id**-arvoa.Haun palauttamat rivit tallennetaan**updatedItems**-muuttujaan,
jonka sisältö asetetaan **items**-tilaan. Tällöin käyttöliittymässä näytetään
päivitetty ostoslista.

## Lisäysnäkymä

Ostoslistanäkymän alalaitaan kiinnitetyn **Lisää**-painikkeen
onPress()-käsittelijä kutsuu **addToList()**-funktiota, joka ohjaa käyttäjän
lisäysnäkymään. Reititys on toteutettu samalla tavalla, kuin etusivulta
ostoslistaan siirtyessä, joten en koe tarpeelliseksi esitellä sitä tarkemmin.

```JSX
  <Button
          mode="contained"
          icon="plus"
          accessibilityLabel="Lisää tuote ostoslistalle"
          style={styles.addButton}
          contentStyle={styles.addButtonContent}
          onPress={() => addToList(shoppingListId)}
        >
          Lisää
        </Button>
```

Lisäystoiminnot on toteutettu **AddItem.tsx**-komponentissa, josta käyttäjä voi
lisätä joko reseptin, tai yksittäisiä tuotteita. Käyttöliittymään renderöitävää
ikkunaa ohjataan **windowHandler**-tilalla.

```TypeScript
  // Tracks which catalog is active: products or recipes.
  const [windowHandler, setWindowHandler] = useState<boolean>(false);
```

Kun **windowHandler** on arvoltaan false, käyttäjälle renderöidään yksittäisten
tuotteiden lisäysnäkymä, muussa tapauksessa näytetään reseptien lisäysnäkymä.
Tilan arvoa voidaan muuttaa näytön ylälaitaan sijoitetuilla painikkeilla.

```JSX
<View style={styles.modeSelector}>
          <Button
            mode={windowHandler ? "outlined" : "contained"}
            style={styles.modeButton}
            contentStyle={styles.buttonContent}
            onPress={() => setWindowHandler(false)}
          >
            Lisää tuote
          </Button>
          <Button
            mode={windowHandler ? "contained" : "outlined"}
            style={styles.modeButton}
            contentStyle={styles.buttonContent}
            onPress={() => {
              setWindowHandler(true);
              setSelectedRecipe(null);
            }}
          >
            Lisää resepti
          </Button>
        </View>
```

Oletusnäkymänä käyttäjälle näytetään yksittäisten tuotteiden lisäysikkuna ja
**Lisää resepti**-painikkeen valitseminen renderöi reseptin lisäysikkunan.

## Reseptin tallentaminen tietokantaan.

**HUOMIO**: Sovelluksen ensimmäisessä versiossa resepti on ensin tallennettava
tietokantaan, jonka jälkeen se voidaan lisätä ostoslistaan. Tämä on tilapäinen
ratkaisu, joka tulee todennäköisesti muuttumaan myöhemmissä versioissa.

Uusi resepti luodaan **Lisää uusi resepti**-painikkeella

```JSX
 <Button
                mode="contained"
                style={styles.actionButton}
                contentStyle={styles.buttonContent}
                onPress={() => setRecipeDialogOpen(true)}
              >
                Lisää uusi resepti
              </Button>
```

Painike avaa dialogi-ikkunan, jossa käyttäjä voi syöttää reseptin tiedot.

```JSX
<TextInput

label="Reseptin nimi"
value={recipeName}
onChangeText={setRecipeName}
/>

<TextInput
label="Ainesosa"
value={ingredientName}
onChangeText={setIngredientName}
/>
<TextInput
label="Määrä"
value={ingredientQuantity}
onChangeText={setIngredientQuantity}
keyboardType="decimal-pad"
/>
<TextInput
label="Yksikkö"
value={ingredientUnit}
onChangeText={setIngredientUnit}
/>

```

Kunkin ainesosan tiedot tallennetaan kolmeen eri muuttujaan, jolloin reseptille
annetaan yksittäisen ainesosan nimi, määrä ja yksikkö.

```TypeScript
const [ingredientName, setIngredientName] = useState("");
  const [ingredientQuantity, setIngredientQuantity] = useState("");
  const [ingredientUnit, setIngredientUnit] = useState("");
```

Tekstikenttien alle renderöidään **Lisää ainesosa**-painike, joka kutsuu
**addIngredientRow()**-funktiota.

```JSX
  <Button mode="outlined" onPress={addIngredientRow}>
              Lisää ainesosa
            </Button>
```

Funktio tyhjentää aluksi mahdollisen virheilmoituksen ja poistaa nimestä ja
yksiköstä ylimääräiset välilyönnit.

```TypeScript
function addIngredientRow() {
    setSaveError(null);

    const productName = ingredientName.trim();
    const quantity = Number(ingredientQuantity.replace(",", "."));
    const unit = ingredientUnit.trim();

    if (!productName || !unit || !Number.isFinite(quantity) || quantity <= 0) {
      setSaveError("Täytä ainesosan nimi, positiivinen määrä ja yksikkö.");
      return;
    }
    //Jatkuu myöhemmissä lainauksissa
```

**const quantity = Number(ingredientQuantity.replace(",", "."));** muuttaa
tuotteen määrän numeroksi ja korvaa pilkun pisteellä. Ehtolause tarkistaa myös,
että ainesosan tiedot on annettu kelvollisessa muodossa ja palauttaa
virheilmoituksen, jos jokin niistä on virheellinen.

Ainesosat tallennetaan **setDraftIngredients**-tilamuuttujaan

```TypeScript
setDraftIngredients((currentIngredients) => [
      ...currentIngredients,
      { productName, quantity, unit },
    ]);
    setIngredientName("");
    setIngredientQuantity("");
    setIngredientUnit("");
  }
```

Parametrina annettu **currentIngredients** mahdollistaa edellisen tilan arvon
käyttämisen. Spread operaattori (...) lisää uuden ainesosan edellisen tilan
perään, jolloin aiemmin lisätyt ainesosat säilyvät. Lopuksi syötekentät
tyhjennetään, jotta käyttäjä voi lisätä seuraavan ainesosan.

Ainesosan tiedot tallennetaan aikaisemmin esittelemälläni painikkeella, jonka
alle renderöidään lisättyjen ainesosien tiedot

```JSX
 {draftIngredients.map((ingredient, index) => (
              <List.Item
                key={`${ingredient.productName}-${index}`}
                title={ingredient.productName}
                description={`${ingredient.quantity} ${ingredient.unit}`}
              />
            ))}
```

Kun reseptin nimi ja ainesosat on lisätty, käyttäjä voi tallentaa reseptin
erillisellä painikkeella

```JSX
 <Button
              onPress={() => {
                void saveRecipe();
                setSelectedRecipe(null);
              }}
            >
              Tallenna
            </Button>
```

Painike kutsuu **saveRecipe()**-funktiota.

```TypeScript
async function saveRecipe() {
    setSaveError(null);
    if (!recipeName.trim()) {
      setSaveError("Anna reseptin nimi.");
      return;
    }
    if (draftIngredients.length === 0) {
      setSaveError("Lisää reseptiin vähintään yksi ainesosa.");
      return;
    }
    try {
      await createRecipe(db, {
        name: recipeName,
        ingredients: draftIngredients,
      });
      await loadAllProducts();
      await loadAllRecipes();
      setRecipeName("");
      setDraftIngredients([]);
      setIngredientName("");
      setIngredientQuantity("");
      setIngredientUnit("");
      setRecipeDialogOpen(false);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Reseptin tallennus epäonnistui.",
      );
    }
  }
```

Funktio tarkistaa ensin, että reseptin nimi ja ainesosat on annettu ja kutsuu
**recipesRepository**-tiedostosta tuotua **createRecipe()**-funktiota, jolle
välitetään tietokantayhteys ja reseptin tiedot sisältävä **input**-olio.
**await** odottaa, että reseptin tallennus tietokantaan on onnistunut, ennen
etenemistä seuraaviin vaiheisiin.

**createRecipe()** siistii ensin reseptin nimen ja tarkistaa, että vähintään
yksi ainesosa on annettu

```TypeScript
export const createRecipe = async (
  db: SQLiteDatabase,
  input: RecipeInput,
): Promise<number> => {
  const recipeName = input.name.trim();

  if (!recipeName) {
    throw new Error("Reseptin nimi ei voi olla tyhjä.");
  }

  if (input.ingredients.length === 0) {
    throw new Error("Reseptissä tulee olla vähintään yksi ainesosa.");
  }
```

Tämän jälkeen tarkistetaan jokaisen ainesosan tiedot. Nimen ja yksikön on oltava
annettuja, ja määrän on oltava positiivinen luku.

Tallennus toteutetaan seuraavaksi tietokantatransaktion avulla , jolloin sen
sisällä tapahtuvat tietokantamuutokset käsitellään yhtenä kokonaisuutena.

```TypeScript
await db.withTransactionAsync(async () => {
    const recipeResult = await db.runAsync(
      "INSERT INTO recipes (name) VALUES (?)",
      recipeName,
    );
    const newRecipeId = recipeResult.lastInsertRowId;
    recipeId = newRecipeId;
//Jatkuu seuraavassa lainauksessa.
```

SQL-komento INSERT INTO lisää uuden rivin **recipes**-tauluun.
**lastInsertRowId** palauttaa lisätyn rivin tunnisteen. Se tallennetaan
**newRecipeId**-muuttujaan, jotta sama tunniste voidaan liittää reseptin
ainesosiin.

Lisätyt ainesosat käydään läpi for...of-silmukalla

```TypeScript
 for (const ingredient of ingredients) {
      const existingProduct = await db.getFirstAsync<{ id: number }>(
        "SELECT id FROM products WHERE name = ? COLLATE NOCASE LIMIT 1",
        ingredient.productName,
      );

      let productId: number;

      if (existingProduct) {
        productId = existingProduct.id;
      } else {
        const productResult = await db.runAsync(
          "INSERT INTO products (name) VALUES (?)",
          ingredient.productName,
        );
        productId = productResult.lastInsertRowId;
      }
```

Tällöin jokaisen ainesosan kohdalla tarkistetaan ensin, löytyykö vastaava tuote
products-taulusta. Jos vastaava tuote löytyy, sen olemassa oleva **id**-arvo
tallennetaan **productId**-muuttujaan. Muussa tapauksessa se lisätään
**products**-tauluun. Uuden tuotteen tunniste saadaan **lastInsertRowId**-arvon
avulla.

Tuotteen tunnisteen ollessa selvillä, ainesosa tallennetaan
**recipe_ingredients**-tauluun.

```TypeScript
await db.runAsync(
        `INSERT INTO recipe_ingredients
          (recipe_id, product_id, quantity, unit)
         VALUES (?, ?, ?, ?)`,
        [newRecipeId, productId, ingredient.quantity, ingredient.unit],
      );
```

Ehtorakenne varmistaa, että resepti on saanut tunnisteen ja palauttaa
virheilmoituksen, jos tunnistetta ei ole

```TypeScript
if (recipeId === undefined) {
    throw new Error("Reseptin tallennus ei palauttanut tunnistetta.");
  }

  return recipeId;
```

Kun **createRecipe()** on onnistunut, **saveRecipe()** lataa tuoteluettelon ja
reseptiluettelon uudelleen, jolloin päivitetyt tiedot näkyvät käyttöliittymässä.
Lopuksi syötekentät tyhjennetään ja reseptin lisäysdialogi suljetaan.

```TypeScript
await loadAllProducts();
      await loadAllRecipes();
      setRecipeName("");
      setDraftIngredients([]);
      setIngredientName("");
      setIngredientQuantity("");
      setIngredientUnit("");
      setRecipeDialogOpen(false);
```

## Reseptin lisääminen ostoslistaan.

Tallennettu resepti näytetään reseptiluettelossa.

```JSX
 {recipeList.map((recipe) => (
                  <List.Item
                    style={styles.listItemContainer}
                    key={recipe.id}
                    title={recipe.name}
                    onLongPress={() => {
                      void removeExistingRecipe(recipe.id);
                    }}
                    description={`${recipe.ingredients.length} ainesosaa`}
                    onPress={() => setSelectedRecipe(recipe)}
```

Kun käyttäjä valitsee reseptin, se asetetaan **selectedRecipe**-tilaan, jolloin
**Lisää ostoslistaan**-painike aktivoituu. Painike kutsuu
**addSelectedRecipe()**-funktiota.

```TypeScript
async function addSelectedRecipe() {
    if (!selectedRecipe) return;

    try {
      await addRecipeToShoppingList(db, shoppingListId, selectedRecipe.id);
      void loadAllRecipes();
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Reseptin lisääminen ostoslistalle epäonnistui.",
      );
    }
  }
```

**addSelectedRecipe** kutsuu **addRecipeToShoppingList()**-funktiota, jolle
välitetään tietokantayhteys, ostoslistan tunniste ja valitun reseptin tunniste.

```TypeScript
export const addRecipeToShoppingList = async (
  db: SQLiteDatabase,
  shoppingListId: number,
  recipeId: number,
): Promise<number> => {
  if (!Number.isInteger(shoppingListId) || shoppingListId < 1) {
    throw new Error("Virheellinen ostoslistan tunniste.");
  }

  if (!Number.isInteger(recipeId) || recipeId < 1) {
    throw new Error("Virheellinen reseptin tunniste.");
  }
  let addedCount = 0;
  //Jatkuu seuraavassa lainauksessa.
```

funktio tarkistaa ensin, että ostoslistan ja reseptin tunnisteet ovat
positiivisia kokonaislukuja. Jos näin ei ole, keskeytys päättyy virheeseen.
**addedCount**-muuttuja toimii laskurina, johon asetetaan ostoslistaan
lisättyjen ainesten määrä.

Seuraavaksi funktio aloittaa transaktion. **withTransactionAsync** ryhmittelee
tietokantatoiminnot yhdeksi kokonaisuudeksi

```TypeScript
await db.withTransactionAsync(async () => {
    const recipe = await db.getFirstAsync<{ id: number; name: string }>(
      "SELECT id, name FROM recipes WHERE id = ?",
      recipeId,
    );
    if (!recipe) {
      throw new Error("Reseptiä ei löytynyt.");
    }
```

SELECT-kysely hakee annetun **id**-arvon mukaisen reseptin **recipes** taulusta.
Jos vastaavaa reseptiä ei löydy, toiminto keskeytetään.

Reseptin ainesosat haetaan **recipe_ingredients**-taulusta ja kyselyssä käytetty
INNER JOIN yhdistää tietokantarivit tuotteisiin, jolloin tulokseen saadaan
tuotteen nimi ja tunniste. **WHERE** rajaa tulokset valittuun reseptiin
**recipeId**-parametrin perusteella.

```TypeScript
const ingredients = await db.getAllAsync<RecipeIngredientRow>(
      `
      SELECT
        products.id AS productId,
        products.name AS productName,
        recipe_ingredients.quantity,
        recipe_ingredients.unit
      FROM recipe_ingredients
      INNER JOIN products
        ON products.id = recipe_ingredients.product_id
      WHERE recipe_ingredients.recipe_id = ?
      ORDER BY recipe_ingredients.id
      `,
      recipeId,
    );

    if (ingredients.length === 0) {
      throw new Error("Reseptissä ei ole ainesosia.");
    }
```

Jos aineosarivejä ei löydy, funktio keskeytetään virheeseen.

Seuraavaksi jokaisesta ainesosasta luodaan ostoslistarivi **for... of**-silmukan
avulla, jolloin jokaisesta ainesosasta lisätään **shopping_list_items**-tauluun
oma rivi.

```TypeScript
for (const ingredient of ingredients) {
      await db.runAsync(
        `
        INSERT INTO shopping_list_items (
          shopping_list_id,
          product_id,
          product_name,
          quantity,
          unit,
          source_recipe_id,
          source_recipe_name,
          is_checked
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 0)
        `,
        [
          shoppingListId,
          ingredient.productId,
          ingredient.productName,
          ingredient.quantity,
          ingredient.unit,
          recipe.id,
          recipe.name,
        ],
      );
    }

    addedCount = ingredients.length;
  });

  return addedCount;
};
```

**addedCount** saa arvokseen lisättyjen rivien määrän ja palautetaan transaktion
jälkeen.

**HUOMIO**: Koska kyseessä on monimutkainen operaatio, joten pyysin tekoälyä
tekemään vaiheittaiset ohjeet koodilainausten kanssa, joiden pohjalta kirjoitin
lisäystoiminnot. **HUOMIO 2**: Toteutin myös yksittäisen tuotteen lisäämisen
tietokantaan. Sen lisääminen toteutetaan liki identtisellä tavalla reseptin
lisäyksen kanssa, poislukien tallennettavien tietokantarivien määrä, joten en
kokenut järkeväksi esitellä sitä tarkemmin raportissani.

## Reseptin poistaminen tietokannasta

Resepti voidaan poistaa tietokannasta reseptirivin
**onLongPress()**-käsittelijällä.

```JSX
 onLongPress={() => {
                      void removeExistingRecipe(recipe.id);
                    }}
```

Käsittelijä kutsuu **RemoveExistingRecipe**-funktiota, joka puolestaan kutsuu
reposition **removeRecipe()**-funktiota. Jos poisto onnistuu, reseptiluettelo
haetaan uudestaan. Virhetilanteessa näytetään virheilmoitus

```TypeScript
async function removeExistingRecipe(id: number) {
  try {
    await removeRecipe(db, id);
    await loadAllRecipes();
  } catch (error) {
    setRemoveError("Reseptin poistaminen epäonnistui");
  }
}
```

**removeRecipe()** tarkistaa ensin tunnisteen ja poistaa sitten reseptin, sekä
sen ainesosarivit.

```TypeScript
await db.withTransactionAsync(async () => {
  await db.runAsync(
    "DELETE from recipe_ingredients WHERE recipe_id = ?",
    id,
  );

  const result = await db.runAsync(
    "DELETE FROM recipes WHERE id = ?",
    id,
  );

  if (result.changes === 0) {
    throw new Error("Poistettavaa reseptiä ei löytynyt.");
  }
});
```

Poisto ei poista tuotteita **products**-taulusta, eikä jo ostoslistalle
lisättyjä rivejä **shopping_list_items**-taulusta.

**HUOMio**: Poistaminen on sovelluksen ensimmäisessä versiossa toteutettu
onLongPress()-käsittelijällä ilman erillistä vahvistusta, sillä sen on lähinnä
tarkoitus helpottaa kehitystyötä. Poiston toiminnallisuutta hiotaan myöhemmissä
versioissa.
**HUOMio 2**: Yksittäisen tuotteen poistaminen toteutetaan pitkälti samalla
tavalla, joten en kokenut järkeväksi esitellä sitä raportissani.
