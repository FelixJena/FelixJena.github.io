# 6b – De Mulder, Renders and Jena branches: extension attempt

Research date: 2026-12-05. Only public sources, no logins, no CAPTCHA or bot-check bypass. Website files were not changed.

**Method.** AGATHA person search (agatha.arch.be, "Search a person"; queried by surname, surname + first name, surname + place, and by act type and year) and the Open Archives public API (`api.openarch.nl`, archives `abl` = State Archives Leuven and `dbe` = doodsprentjes.be). Web searches covered Geneanet, Find a Grave, bidprentjes and rouwbrieven.

**Main result.** These branches cannot be taken further with online indexes. The children concerned were born from 1899 to 1915, so their own marriages fall in about 1920–1940, and their children's births after that. Coverage of the online indexes for these villages:

| record type | indexed up to about | villages |
|---|---|---|
| marriages (AGATHA `HUVLB`) | 1918–1923 | Loonbeek, Neerijse, Huldenberg, Oud-Heverlee (checked with common surnames) |
| births (AGATHA `GAVLB`) | 1901 | Sint-Joris-Weert. Loonbeek and Neerijse births from 1896 onward do not show up at all |
| civil deaths | not indexed online | Leuven area |

A search for all acts naming any Jena (30 hits in AGATHA, 46 in Open Archives `abl`) finds no marriage after 1918 where Stephania, Maria Louisa or Emile Jena appears as parent of the bride or groom. **So no new descendant could be CONFIRMED or made LIKELY.** What was found is listed below as corrections, extra detail on existing ids, and leads.

`AGATHA` = https://agatha.arch.be/en/search/analyses/ (tab "Search a person"; search by the surname given and the act ID shows up).
`OA:` = `https://www.openarchieven.nl/abl:` (or `abb:` / `dbe:` where stated) + id + `/en`.

---

## (a) Corrections and additions for existing ids

| id | person | field | value | status | source |
|---|---|---|---|---|---|
| 6048 | Constantinus Karel De Mulder | birth | **22/05/1899**, Sint-Joris-Weert. The data file still has 02/05/1899 | CONFIRMED | birth act, OA:db1a8f20-bdcf-5b27-9cd0-b5dc89b8d50d |
| 6049 | Virginia (Maria) De Mulder | birth | 03/02/1901, Sint-Joris-Weert (agrees) | CONFIRMED | OA:0f4c76f2-8d73-6021-fde3-13efa6b65c0e |
| 6049 / 6053 | Virginia De Mulder x Jules Maria Cattelain | marriage | not indexed. AGATHA has only 1 "Jules Cattelain" (a Marcinelle merchant, witness in Brussels in 1906; no reason to link him). Open Archives `abl` has no Cattelain after 1857 | – | AGATHA (Cattelain); OA API |
| 6050, 6051, 6052 | Joris, Andreas, Frans De Mulder | birth/marriage/death | not indexed (SJW births stop in 1901, marriages after about 1923 are not online) | – | – |
| 1023 | Joannes De Mulder | occupation/residence 1901 | "Jean Demulder", farmer (*fermier*), living in Sint-Joris-Weert, age 31; witness at his sister's marriage in Schaarbeek on 12/01/1901 | CONFIRMED (name, age, residence and the bride's parents Franciscus Demulder x Joanna Thielens match) | AGATHA HUVLB_HUBRU_00647072_0; OA abb:25ea2286-556b-aa11-598b-62c32c6b89fa |
| 1023 | Joannes De Mulder | siblings (context only, not descendants) | Virginie Demulder, b. 05/09/1872 SJW, m. 12/01/1901 Schaarbeek André Martin D'hooghe (b. 03/04/1880 Schaarbeek). Maria Leonia Demulder, b. 06/09/1875 SJW, m. 07/01/1899 SJW Jan Baptist Schroeders (b. 29/12/1874 SJW). Both are daughters of Franciscus (François) Demulder and Joanna Thielens | CONFIRMED | AGATHA HUVLB_HUBRU_00647072_0 and HUVLB_HUBRA_00066762_0; OA:f5afb82b-4909-4a7d-f55c-f1f86aae3290 |
| 1023 | Joannes De Mulder | death | not found | – | – |
| 1014 | Stephania Jena | death | not found. In the AGATHA index she never appears as a deceased parent (no child's marriage indexed) | – | – |
| 1022 | Joannes Baptista Renders | alive 1918 | living in Loonbeek, farmer (*landbouwer*), age 59, at his daughter's wedding on 13/04/1918 | CONFIRMED | AGATHA HUVLB_HUBRA_00723886_0; OA:eae3ddd5-9fbe-b797-dbc3-9809ffee7fc0 |
| 1022 | Joannes Baptista Renders | war damage file 1919–1926 | file "Oorlogsschade arrondissement Leuven", register 83, file 26231: claimant "Jan Baptist Renders", Loonbeek, landbouwer. The file also names "Maria Jenoe" of Loonbeek, almost certainly his late wife Maria Louisa Jena (index spelling) | LIKELY (name, place and occupation match; the wife's name is garbled) | AGATHA OORLOGVBR_OORLOG2_00026234 (search surname "Renders" or "Jenoe") |
| 1022 | Joannes Baptista Renders | death | not found. Probably after 1918, and if the war damage claim was his own, after 1919 | – | – |
| 3042 | Joanna Marie Renders | birth | AGATHA/Open Archives give **13/10/1896** Loonbeek. The tree has 13/08/1896. Check the scan or her bidprentje | LIKELY correction (index value; the month may be misread on one side) | AGATHA HUVLB_HUBRA_00723886_0; OA:eae3ddd5-9fbe-b797-dbc3-9809ffee7fc0 |
| 3042 | Joanna Marie Renders | marriage | 13/04/1918, Loonbeek (act no. 1), "zonder beroep" (no occupation) | CONFIRMED | same act |
| 3048 | Vandenput (tree: "Joannes Alfons") | name, birth, parents | in the act: **Joannes Alonsius Vanden Put**, b. **28/05/1889 Huldenberg**, farmer in Huldenberg. Son of Henricus Vanden Put (farmer, Huldenberg, age 63 in 1918) and Maria Theresia Vander Steen († 10/12/1914 Huldenberg) | CONFIRMED | same act |
| note | file 3 of this research | – | file 3 calls Joanna Maria Renders "not in the tree". She is id 3042 | – | – |
| 3043, 3044, 3046 | Constantius, Victor, Bertha Renders | birth/marriage | not indexed: Loonbeek births are not online, and no marriage with mother "Jena" appears after 1918. The "Victor Renders, Huldenberg, age 22" who witnessed a 1903 Loonbeek marriage (HUVLB_HUBRA_00153786_0) was born about 1881, so he is **not** id 3044 | – | – |
| 1024 | Maria Emerentia Vanderborght | death | not found (no dbe card, no index). Do not confuse her with Emerentia Vanderborght 1914–1940 (see file 3) | – | – |
| 5052 | Stan Jena | birth | not found under Jena, Gena, Jenna, Jenne, Jeena or Genna, with first names Stan, Stanislas or Stanislaus. Neerijse births from 1902 are not indexed | – | – |
| 1015 | Emile Jena | other children | none found (same coverage gap) | – | – |

## (b) NEW persons (CONFIRMED or LIKELY only)

None. No new descendant (child or grandchild born up to 1925) could be documented from public online sources. All candidates below stay at LEAD level and are **not** listed in the NEW format on purpose.

## Leads (not for the website yet)

- **L1, Bertha / Vandendael (LEAD):** a doodsprentje on doodsprentjes.be gives **Maria Rosalia Bertha Vandendael**, b. 21/08/1902 Huldenberg, † 13/08/1997 De Panne, **partner Renders** (card 18_222447): OA dbe:6a6aec60-5c4e-2eaa-1feb-2c93bb66e1cc. The tree has "Bertha **Renders** x Leopold Vandendael" (3046/3097). It is possible that the tree reversed the roles, i.e. that a Bertha **Vandendael** married one of the Renders sons (Constantius or Victor?). Check before changing anything. The only Leopold Vandendael in AGATHA from this area (b. 07/09/1864 Huldenberg, m. 26/11/1902 Neerijse Maria Coleta Berthels, HUVLB_HUBRA_00220197_0) is a generation too old to be Bertha Renders' husband, but he could be the **father** of Maria Rosalia Bertha Vandendael (b. 1902).
- **L2 (LEAD, weak):** Henri Vandendael, b. 20/03/1902 Overijse, † 05/03/1990 Overijse; doodsprentje lists a second partner "Renders": OA dbe:79fb35a6-7949-ec12-8e5f-48602c9857c4 (card 18_145591). Not linked to this family by any evidence.
- **L3 (LEAD, weak):** "Constant Demulder", age 22, workman (*werkman*), living in Grez-Doiceau, witness at a marriage in Ottenburg on 11/12/1920: OA:a271d3a3-306e-6107-c6ba-a2da7369fb2c. Constantinus Karel (b. 22/05/1899) would have been 21, so this is probably someone else.

## (c) Dead ends

- AGATHA marriages for Loonbeek, Neerijse, Huldenberg and Sint-Joris-Weert stop at about 1918–1923. Births for SJW stop in 1901; Loonbeek and Neerijse births after 1895 are not in the index. Civil death acts for the Leuven area are not indexed.
- Searched without result: Demulder/De Mulder with Constantinus, Constant, Karel, Carolus, Virginia, Joris, Georges, Georgius, Andreas, André, Franciscus, Frans; Renders with Victor, Constant(ius), Bertha, Alfons, Alphonse; Cattelain (Jules); Jena/Gena/Jenna/Jenne/Jeena/Genna with Stan, Stanislas, Stanislaus, Stephania, Maria Louisa; Vanderborght Maria Emerentia; Vandendael Leopold; Vanden Put / Vandenput.
- doodsprentjes.be (via Open Archives `dbe`): no Jena, Gena or Jenna cards at all. The Demulder, Renders, Vanderborght, Vandenput, Vandendael, Debecker and Vande Velde cards from this region belong to other families (checked by birth date and place), except leads L1 and L2.
- **Geneanet:** the tree pages (e.g. gw.geneanet.org/lvdb91) return a Cloudflare "managed challenge" (HTTP 403). Not bypassed.
- **FamilySearch:** search needs a login. Not used.
- **Find a Grave / web search:** nothing for Jena, De Mulder or Renders in Sint-Joris-Weert, Neerijse or Loonbeek.
- The doodsprentjes.be card pages themselves (`?p=search&nummer=…`) return "Geen personen gevonden" ("no persons found") to a direct request, so the full card text (with the partner's first name) could not be read.

## (d) Actions only the user can do

1. **Municipal civil registry (Burgerzaken).** Death acts older than 50 years and marriage acts older than 75 years are public in Belgium.
   - **Huldenberg** (covers Loonbeek and Neerijse): the marriages of Constantius, Victor, Bertha, Marie Theresia and Alfons Renders, and of Stan and Petrus Arthur Jena; the deaths of J.B. Renders and Maria Emerentia Vanderborght; the birth of Stan Jena (1904).
   - **Oud-Heverlee** (covers Sint-Joris-Weert): the deaths of Stephania Jena and Joannes De Mulder; the marriages of the De Mulder children, including Virginia x Cattelain.
2. **doodsprentjes.be in a browser:** open cards 18_222447 (Maria Rosalia Bertha Vandendael) and 18_145591 (Henri Vandendael) and read the partner's full name (leads L1 and L2).
3. **FamilySearch (free account):** the Belgian civil registers ("Belgium, Civil Registration") have images for Loonbeek, Neerijse and Sint-Joris-Weert past the indexed years, often up to about 1910–1920 for births. Browse the Loonbeek birth registers 1897–1915 for the Renders children, and Sint-Joris-Weert 1902–1910 for Joris, Andreas and Frans De Mulder. Also check the scan of Joanna Maria Renders' birth (13 Aug or 13 Oct 1896).
4. **Heemkundige kringen** (local heritage societies) of Huldenberg/Neerijse and Oud-Heverlee: bidprentjes collections for Renders, De Mulder and Jena.
5. **Geneanet:** look for tree lvdb91 (Vanderborght?) in a normal browser; it may contain Emile Jena's descendants.
