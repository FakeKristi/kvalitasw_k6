import requests

HEADERS = {
    "Authorization": "Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiIxMSIsImF1ZCI6WyJiYWNrZW5kIl0sImlhdCI6MTc2ODg5NDA0OSwiZXhwIjoxNzY4OTgwNDQ5fQ.YuIn7Z36rs29_lrNYmog4pMmcTwqIhAayu-T6f28XDqLymwJR3G5IRWNI6XfbW4vAH4B4KYQTxrpP5jO16zo-w",
    "Content-Type": "application/json"
}

def get_ids():
    response = requests.get("https://memopad.script.projnull.eu/api/folders/", headers=HEADERS)
    response.raise_for_status()

    data = response.json()

    return data["subFolderIds"]

def delete_item(item_id):
    response = requests.delete("https://memopad.script.projnull.eu/api/folders/"+str(item_id)+"/delete", headers=HEADERS)

    if response.status_code in (200, 204):
        print(f"Deleted item {item_id}")
    else:
        print(f"Failed to delete item {item_id}: {response.status_code} - {response.text}")

def main():
    try:
        ids = get_ids()
        print(f"Found {len(ids)} items to delete")

        for item_id in ids:
            delete_item(item_id)

    except requests.RequestException as e:
        print(f"API error: {e}")

if __name__ == "__main__":
    main()
