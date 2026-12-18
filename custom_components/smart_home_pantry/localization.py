TRANSLATIONS = {
    "en": {
        "product": "Product",
        "expired_days": "expired {days} days ago",
        "expires_today": "expires today",
        "expires_in": "expires in {days} days",
        "no_date": "no date",
        "expired": "Expired:",
        "expiring": "Expiring:",
        "notification_title": "Expiring products - Smart Home Pantry",
        "push_title": "Expiring products",
        "more": "... and {count} more",
        "sheet": "Expired products",
        "header_name": "Product name",
        "header_barcode": "Barcode",
        "header_quantity": "Quantity",
        "header_expiry": "Expiry date",
        "header_days": "Days since expiry",
        "filename": "expired_products",
        "locations_default": "Pantry, Fridge, Freezer",
    },
    "it": {
        "product": "Prodotto",
        "expired_days": "scaduto da {days} giorni",
        "expires_today": "scade oggi",
        "expires_in": "scade tra {days} giorni",
        "no_date": "senza data",
        "expired": "Scaduti:",
        "expiring": "In scadenza:",
        "notification_title": "Prodotti in scadenza - Smart Home Pantry",
        "push_title": "Prodotti in scadenza",
        "more": "... e altri {count}",
        "sheet": "Prodotti scaduti",
        "header_name": "Nome prodotto",
        "header_barcode": "Codice a barre",
        "header_quantity": "Quantita",
        "header_expiry": "Data di scadenza",
        "header_days": "Giorni dalla scadenza",
        "filename": "prodotti_scaduti",
        "locations_default": "Dispensa, Frigo, Freezer",
    },
}


def language(code):
    return "it" if str(code or "").lower().split("-")[0] == "it" else "en"


def text(code, key, **values):
    value = TRANSLATIONS[language(code)][key]
    for name, replacement in values.items():
        value = value.replace("{" + name + "}", str(replacement))
    return value
