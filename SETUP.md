# Church laptop setup

The printed address is always:

```text
http://192.168.0.10:8080
```

## 1. Keep that address free on the router

This router already leaves `.10` free. Phones get addresses from `.100` to `.200`. Do not shrink that pool unless someone has changed it.

1. Plug a cable from a **LAN** port on the indoor router to the laptop. Do not use the port labelled for the outdoor unit.
2. On the laptop, open a browser and go to `http://192.168.0.1`.
3. Password is `admin` unless someone changed it. Check the sticker on the router if that fails.
4. Open **Advance Settings** (yellow gear). You should see tabs: **Power-save**, **Router**, **Static IP**, **Firewall**, **Management**, **Other**.
5. Open the **Router** tab. Check these values, then click **Apply** only if you had to fix one:

   | Field | Must be |
   |---|---|
   | LAN IP | `192.168.0.1` |
   | Subnet Mask | `255.255.255.0` |
   | DHCP Server | **Enable** |
   | Primary DNS | `192.168.0.1` |
   | DHCP IP Pool | `192.168.0.100` to `192.168.0.200` |

   Leave NAT, MTU, APN, and everything below **Apply** alone.

6. **Several duty laptops:** skip the **Static IP** tab. Set `192.168.0.10` on each laptop in step 2. Only one of those laptops may be plugged in at a time.

7. **One dedicated laptop only (optional):** open the **Static IP** tab, click **Add**, enter IP `192.168.0.10` and that laptop’s Ethernet MAC address, then save. The router will always give that computer `.10` even if it uses DHCP. This does not transfer to a different laptop.

To copy a Mac Ethernet MAC: **System Settings > Network > Ethernet > Details > Hardware**.  
To copy a Windows Ethernet MAC: **Settings > Network & internet > Ethernet**, then the physical address (MAC).

Do not change **LAN IP** to `.10`. That address is for the laptop, not the router.

## 2. Give every duty laptop the same address

Do this on Ethernet (the cable), not Wi-Fi. Use the same numbers on every Mac and Windows laptop.

| | |
|---|---|
| IP address | `192.168.0.10` |
| Subnet mask | `255.255.255.0` |
| Router / gateway | `192.168.0.1` |
| DNS | `192.168.0.1` |

### Mac

1. Plug in the cable.
2. Open **System Settings > Network**.
3. Click **Ethernet** (or **USB LAN** if you use a dongle).
4. Click **Details** (or **Advanced**).
5. Open **TCP/IP**.
6. Set **Configure IPv4** to **Manually**.
7. Fill in the table above. Click **OK**, then **Apply**.

### Windows

1. Plug in the cable.
2. Open **Settings > Network & internet > Ethernet**.
3. Click the connection, then **Edit** next to **IP assignment**.
4. Choose **Manual**, turn **IPv4** on.
5. Fill in the table above. Save.

If Windows asks to allow the app through the firewall, allow it on private networks.

## 3. Check it before you print

1. Open **TOBC Clock-In Server**.
2. If this laptop is new: paste the cloud admin address and sync token, press **Test connection**, then **Save and continue**.
3. Turn the server **on**.
4. The address on screen must be `http://192.168.0.10:8080`. If it is not, the cable is on the wrong network, or IPv4 is still set to DHCP. Fix step 2 and turn the server off and on.
5. On a phone: join the church Wi-Fi, turn **mobile data off**, open `http://192.168.0.10:8080`. You should see the clock-in page.

Then print. Put the Wi-Fi name and password on the poster, and a QR for `http://192.168.0.10:8080`. Put the address in text under the QR.

## 4. Every service

1. Power the indoor router. Wait for the green light.
2. Cable the **one** duty laptop into a LAN port.
3. Open the app and turn the server on. Confirm the address is still `http://192.168.0.10:8080`.
4. Wait until **Cloud sync** shows it is online and has just synced. A new laptop downloads workers, phone locks, and today's clock-ins from admin before it can continue the service.
5. Keep the laptop awake and plugged into power.
6. After service, turn the server off and close the app.

## 5. Change to another laptop

Do this if the duty laptop dies, the owner has to leave, or you just want to switch.

1. On the laptop that is on now: press **Sync now**. Wait until it says it synced. If that laptop is already off or broken, skip this. Anyone who clocked in after the last successful sync will need to clock in again on the next laptop.
2. Turn the server **off**. Unplug the cable.
3. On the next laptop: same Ethernet numbers as step 2, same cloud admin address and sync token.
4. Plug it in, turn the server **on**, wait until **Cloud sync** is online and has just synced.
5. **Clocked in** should match what admin shows for today. Phones keep the same poster address.

Only one server at a time. Two laptops on the same `.10` address will break the network.

## 6. What workers do

1. Join the church Wi-Fi on the poster. Turn **mobile data off**.
2. Scan the clock-in QR (or type `http://192.168.0.10:8080`).
3. First time: enter username and setup code, then **Setup Device**.
4. After that: open the page and clock in.

## If something fails

| What you see | What to do |
|---|---|
| App shows a different address than `.10` | Cable, then step 2. Only one laptop plugged in. |
| Phone cannot open the page | Same Wi-Fi, mobile data off. Isolation off on the router. Server is on. |
| Phone says Not connected or Could not verify this device | The page reached this laptop, but the laptop cannot see the phone on the Wi-Fi. Same network, mobile data off, laptop Wi-Fi off. Isolation off on the router. Resetting the device in admin does not fix this. |
| Clocked in is 0 after switching laptops | Wait for Cloud sync on the new laptop. Press Sync now. |
| Cloud sync says Offline | Outdoor unit / data is down. Clock-in still works. Leave the server on. |

Do not reprint posters unless this address changes. If you must change it, change every duty laptop, then reprint the clock-in QR only.
