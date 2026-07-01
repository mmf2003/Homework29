const fetchUser = require("../src/UserApi.js");

describe("User API", () => {
    beforeEach(() => {
        global.fetch = jest.fn();
    });

    test("[OK] User fetched", async () => {
        const fakeUser = {
            name: "Leanne Graham",
            username: "Bret",
            email: "Sincere@april.biz",
        };

        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => fakeUser,
        });

        const user = await fetchUser(7);

        expect(fetch).toHaveBeenCalledWith(
            `https://jsonplaceholder.typicode.com/users/7`,
        );
        expect(user).toEqual(fakeUser);
    });

    test("[ERROR] User not found", async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
        });

        await expect(fetchUser(7)).rejects.toThrow("User not found");
    });
});
