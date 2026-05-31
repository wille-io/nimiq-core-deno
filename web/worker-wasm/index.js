let wasm_bindgen;
(function() {
    const __exports = {};
    let script_src;
    if (typeof document !== 'undefined' && document.currentScript !== null) {
        script_src = new URL(document.currentScript.src, location.href).toString();
    }
    let wasm = undefined;

    function addToExternrefTable0(obj) {
        const idx = wasm.__externref_table_alloc();
        wasm.__wbindgen_externrefs.set(idx, obj);
        return idx;
    }

    function _assertClass(instance, klass) {
        if (!(instance instanceof klass)) {
            throw new Error(`expected instance of ${klass.name}`);
        }
    }

    const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(state => state.dtor(state.a, state.b));

    function debugString(val) {
        // primitive types
        const type = typeof val;
        if (type == 'number' || type == 'boolean' || val == null) {
            return  `${val}`;
        }
        if (type == 'string') {
            return `"${val}"`;
        }
        if (type == 'symbol') {
            const description = val.description;
            if (description == null) {
                return 'Symbol';
            } else {
                return `Symbol(${description})`;
            }
        }
        if (type == 'function') {
            const name = val.name;
            if (typeof name == 'string' && name.length > 0) {
                return `Function(${name})`;
            } else {
                return 'Function';
            }
        }
        // objects
        if (Array.isArray(val)) {
            const length = val.length;
            let debug = '[';
            if (length > 0) {
                debug += debugString(val[0]);
            }
            for(let i = 1; i < length; i++) {
                debug += ', ' + debugString(val[i]);
            }
            debug += ']';
            return debug;
        }
        // Test for built-in
        const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
        let className;
        if (builtInMatches && builtInMatches.length > 1) {
            className = builtInMatches[1];
        } else {
            // Failed to match the standard '[object ClassName]'
            return toString.call(val);
        }
        if (className == 'Object') {
            // we're a user defined class or Object
            // JSON.stringify avoids problems with cycles, and is generally much
            // easier than looping through ownProperties of `val`.
            try {
                return 'Object(' + JSON.stringify(val) + ')';
            } catch (_) {
                return 'Object';
            }
        }
        // errors
        if (val instanceof Error) {
            return `${val.name}: ${val.message}\n${val.stack}`;
        }
        // TODO we could test for more things here, like `Set`s and `Map`s.
        return className;
    }

    function getArrayU8FromWasm0(ptr, len) {
        ptr = ptr >>> 0;
        return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
    }

    let cachedDataViewMemory0 = null;
    function getDataViewMemory0() {
        if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
            cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
        }
        return cachedDataViewMemory0;
    }

    function getStringFromWasm0(ptr, len) {
        ptr = ptr >>> 0;
        return decodeText(ptr, len);
    }

    let cachedUint8ArrayMemory0 = null;
    function getUint8ArrayMemory0() {
        if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
            cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
        }
        return cachedUint8ArrayMemory0;
    }

    function handleError(f, args) {
        try {
            return f.apply(this, args);
        } catch (e) {
            const idx = addToExternrefTable0(e);
            wasm.__wbindgen_exn_store(idx);
        }
    }

    function isLikeNone(x) {
        return x === undefined || x === null;
    }

    function makeClosure(arg0, arg1, dtor, f) {
        const state = { a: arg0, b: arg1, cnt: 1, dtor };
        const real = (...args) => {

            // First up with a closure we increment the internal reference
            // count. This ensures that the Rust closure environment won't
            // be deallocated while we're invoking it.
            state.cnt++;
            try {
                return f(state.a, state.b, ...args);
            } finally {
                real._wbg_cb_unref();
            }
        };
        real._wbg_cb_unref = () => {
            if (--state.cnt === 0) {
                state.dtor(state.a, state.b);
                state.a = 0;
                CLOSURE_DTORS.unregister(state);
            }
        };
        CLOSURE_DTORS.register(real, state, state);
        return real;
    }

    function makeMutClosure(arg0, arg1, dtor, f) {
        const state = { a: arg0, b: arg1, cnt: 1, dtor };
        const real = (...args) => {

            // First up with a closure we increment the internal reference
            // count. This ensures that the Rust closure environment won't
            // be deallocated while we're invoking it.
            state.cnt++;
            const a = state.a;
            state.a = 0;
            try {
                return f(a, state.b, ...args);
            } finally {
                state.a = a;
                real._wbg_cb_unref();
            }
        };
        real._wbg_cb_unref = () => {
            if (--state.cnt === 0) {
                state.dtor(state.a, state.b);
                state.a = 0;
                CLOSURE_DTORS.unregister(state);
            }
        };
        CLOSURE_DTORS.register(real, state, state);
        return real;
    }

    function passArray8ToWasm0(arg, malloc) {
        const ptr = malloc(arg.length * 1, 1) >>> 0;
        getUint8ArrayMemory0().set(arg, ptr / 1);
        WASM_VECTOR_LEN = arg.length;
        return ptr;
    }

    function passStringToWasm0(arg, malloc, realloc) {
        if (realloc === undefined) {
            const buf = cachedTextEncoder.encode(arg);
            const ptr = malloc(buf.length, 1) >>> 0;
            getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
            WASM_VECTOR_LEN = buf.length;
            return ptr;
        }

        let len = arg.length;
        let ptr = malloc(len, 1) >>> 0;

        const mem = getUint8ArrayMemory0();

        let offset = 0;

        for (; offset < len; offset++) {
            const code = arg.charCodeAt(offset);
            if (code > 0x7F) break;
            mem[ptr + offset] = code;
        }
        if (offset !== len) {
            if (offset !== 0) {
                arg = arg.slice(offset);
            }
            ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
            const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
            const ret = cachedTextEncoder.encodeInto(arg, view);

            offset += ret.written;
            ptr = realloc(ptr, len, offset, 1) >>> 0;
        }

        WASM_VECTOR_LEN = offset;
        return ptr;
    }

    function takeFromExternrefTable0(idx) {
        const value = wasm.__wbindgen_externrefs.get(idx);
        wasm.__externref_table_dealloc(idx);
        return value;
    }

    let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    function decodeText(ptr, len) {
        return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
    }

    const cachedTextEncoder = new TextEncoder();

    if (!('encodeInto' in cachedTextEncoder)) {
        cachedTextEncoder.encodeInto = function (arg, view) {
            const buf = cachedTextEncoder.encode(arg);
            view.set(buf);
            return {
                read: arg.length,
                written: buf.length
            };
        }
    }

    let WASM_VECTOR_LEN = 0;

    function wasm_bindgen__convert__closures_____invoke__h24881d6f604f3723(arg0, arg1, arg2) {
        wasm.wasm_bindgen__convert__closures_____invoke__h24881d6f604f3723(arg0, arg1, arg2);
    }

    function wasm_bindgen__convert__closures_____invoke__h5114e2042289f3b7(arg0, arg1, arg2) {
        wasm.wasm_bindgen__convert__closures_____invoke__h5114e2042289f3b7(arg0, arg1, arg2);
    }

    function wasm_bindgen__convert__closures_____invoke__h874d3a12a7b40850(arg0, arg1) {
        wasm.wasm_bindgen__convert__closures_____invoke__h874d3a12a7b40850(arg0, arg1);
    }

    function wasm_bindgen__convert__closures_____invoke__hfcaf6a60ffcea913(arg0, arg1, arg2) {
        wasm.wasm_bindgen__convert__closures_____invoke__hfcaf6a60ffcea913(arg0, arg1, arg2);
    }

    function wasm_bindgen__convert__closures_____invoke__hd263c9398346f2a5(arg0, arg1, arg2) {
        wasm.wasm_bindgen__convert__closures_____invoke__hd263c9398346f2a5(arg0, arg1, arg2);
    }

    function wasm_bindgen__convert__closures_____invoke__ha473015aa0fe459d(arg0, arg1) {
        wasm.wasm_bindgen__convert__closures_____invoke__ha473015aa0fe459d(arg0, arg1);
    }

    function wasm_bindgen__convert__closures_____invoke__h85b61fe9388db326(arg0, arg1, arg2) {
        wasm.wasm_bindgen__convert__closures_____invoke__h85b61fe9388db326(arg0, arg1, arg2);
    }

    function wasm_bindgen__convert__closures_____invoke__h798fb1b92cb4e45e(arg0, arg1, arg2, arg3) {
        wasm.wasm_bindgen__convert__closures_____invoke__h798fb1b92cb4e45e(arg0, arg1, arg2, arg3);
    }

    const __wbindgen_enum_BinaryType = ["blob", "arraybuffer"];

    const __wbindgen_enum_IdbTransactionMode = ["readonly", "readwrite", "versionchange", "readwriteflush", "cleanup"];

    const AddressFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_address_free(ptr >>> 0, 1));

    const ClientFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_client_free(ptr >>> 0, 1));

    const ClientConfigurationFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_clientconfiguration_free(ptr >>> 0, 1));

    const HashedTimeLockedContractFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_hashedtimelockedcontract_free(ptr >>> 0, 1));

    const PolicyFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_policy_free(ptr >>> 0, 1));

    const SignatureProofFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_signatureproof_free(ptr >>> 0, 1));

    const StakingContractFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_stakingcontract_free(ptr >>> 0, 1));

    const TransactionFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_transaction_free(ptr >>> 0, 1));

    const VestingContractFinalization = (typeof FinalizationRegistry === 'undefined')
        ? { register: () => {}, unregister: () => {} }
        : new FinalizationRegistry(ptr => wasm.__wbg_vestingcontract_free(ptr >>> 0, 1));

    /**
     * @enum {0 | 1 | 2 | 3}
     */
    const AccountType = Object.freeze({
        Basic: 0, "0": "Basic",
        Vesting: 1, "1": "Vesting",
        HTLC: 2, "2": "HTLC",
        Staking: 3, "3": "Staking",
    });
    __exports.AccountType = AccountType;

    /**
     * An object representing a Nimiq address.
     * Offers methods to parse and format addresses from and to strings.
     */
    class Address {
        static __wrap(ptr) {
            ptr = ptr >>> 0;
            const obj = Object.create(Address.prototype);
            obj.__wbg_ptr = ptr;
            AddressFinalization.register(obj, obj.__wbg_ptr, obj);
            return obj;
        }
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            AddressFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_address_free(ptr, 0);
        }
        /**
         * Deserializes an address from a byte array.
         * @param {Uint8Array} bytes
         * @returns {Address}
         */
        static deserialize(bytes) {
            const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.address_deserialize(ptr0, len0);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return Address.__wrap(ret[0]);
        }
        /**
         * Parses an address from a string representation, either user-friendly or hex format.
         *
         * Throws when an address cannot be parsed from the string.
         * @param {string} str
         * @returns {Address}
         */
        static fromString(str) {
            const ptr0 = passStringToWasm0(str, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.address_fromString(ptr0, len0);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return Address.__wrap(ret[0]);
        }
        /**
         * @param {Uint8Array} bytes
         */
        constructor(bytes) {
            const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.address_new(ptr0, len0);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            this.__wbg_ptr = ret[0] >>> 0;
            AddressFinalization.register(this, this.__wbg_ptr, this);
            return this;
        }
        /**
         * Parses an address from an {@link Address} instance, a hex string representation, or a byte array.
         *
         * Throws when an address cannot be parsed from the argument.
         * @param {string | Uint8Array} addr
         * @returns {Address}
         */
        static fromAny(addr) {
            const ret = wasm.address_fromAny(addr);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return Address.__wrap(ret[0]);
        }
        /**
         * Formats the address into a plain string format.
         * @returns {string}
         */
        toPlain() {
            let deferred1_0;
            let deferred1_1;
            try {
                const ret = wasm.address_toPlain(this.__wbg_ptr);
                deferred1_0 = ret[0];
                deferred1_1 = ret[1];
                return getStringFromWasm0(ret[0], ret[1]);
            } finally {
                wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
            }
        }
    }
    if (Symbol.dispose) Address.prototype[Symbol.dispose] = Address.prototype.free;
    __exports.Address = Address;

    /**
     * Nimiq Albatross client that runs in browsers via WASM and is exposed to Javascript.
     *
     * ### Usage:
     *
     * ```js
     * import init, * as Nimiq from "./pkg/nimiq_web_client.js";
     *
     * init().then(async () => {
     *     const config = new Nimiq.ClientConfiguration();
     *     const client = await config.instantiateClient();
     *     // ...
     * });
     * ```
     */
    class Client {
        static __wrap(ptr) {
            ptr = ptr >>> 0;
            const obj = Object.create(Client.prototype);
            obj.__wbg_ptr = ptr;
            ClientFinalization.register(obj, obj.__wbg_ptr, obj);
            return obj;
        }
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            ClientFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_client_free(ptr, 0);
        }
        /**
         * Fetches the staker for the provided address from the network.
         *
         * Throws if the address cannot be parsed and on network errors.
         * @param {string | Uint8Array} address
         * @returns {Promise<PlainStaker | undefined>}
         */
        getStaker(address) {
            const ret = wasm.client_getStaker(this.__wbg_ptr, address);
            return ret;
        }
        /**
         * Fetches the account for the provided address from the network.
         *
         * Throws if the address cannot be parsed and on network errors.
         * @param {string | Uint8Array} address
         * @returns {Promise<PlainAccount>}
         */
        getAccount(address) {
            const ret = wasm.client_getAccount(this.__wbg_ptr, address);
            return ret;
        }
        /**
         * Fetches the stakers for the provided addresses from the network.
         *
         * Throws if an address cannot be parsed and on network errors.
         * @param {(string | Uint8Array)[]} addresses
         * @returns {Promise<(PlainStaker | undefined)[]>}
         */
        getStakers(addresses) {
            const ret = wasm.client_getStakers(this.__wbg_ptr, addresses);
            return ret;
        }
        /**
         * Fetches the accounts for the provided addresses from the network.
         *
         * Throws if an address cannot be parsed and on network errors.
         * @param {(string | Uint8Array)[]} addresses
         * @returns {Promise<PlainAccount[]>}
         */
        getAccounts(addresses) {
            const ret = wasm.client_getAccounts(this.__wbg_ptr, addresses);
            return ret;
        }
        /**
         * Fetches a block by its height (block number).
         *
         * Throws if the client does not have the block.
         *
         * Fetching blocks from the network is not yet available.
         * @param {number} height
         * @returns {Promise<PlainBlock>}
         */
        getBlockAt(height) {
            const ret = wasm.client_getBlockAt(this.__wbg_ptr, height);
            return ret;
        }
        /**
         * Returns the block hash of the current blockchain head.
         * @returns {Promise<string>}
         */
        getHeadHash() {
            const ret = wasm.client_getHeadHash(this.__wbg_ptr);
            return ret;
        }
        /**
         * Fetches the validator for the provided address from the network.
         *
         * Throws if the address cannot be parsed and on network errors.
         * @param {string | Uint8Array} address
         * @returns {Promise<PlainValidator | undefined>}
         */
        getValidator(address) {
            const ret = wasm.client_getValidator(this.__wbg_ptr, address);
            return ret;
        }
        /**
         * Returns the current blockchain head block.
         * Note that the web client is a light client and does not have block bodies, i.e. no transactions.
         * @returns {Promise<PlainBlock>}
         */
        getHeadBlock() {
            const ret = wasm.client_getHeadBlock(this.__wbg_ptr);
            return ret;
        }
        /**
         * Returns the network ID that the client is connecting to.
         * @returns {Promise<number>}
         */
        getNetworkId() {
            const ret = wasm.client_getNetworkId(this.__wbg_ptr);
            return ret;
        }
        /**
         * Fetches the validators for the provided addresses from the network.
         *
         * Throws if an address cannot be parsed and on network errors.
         * @param {(string | Uint8Array)[]} addresses
         * @returns {Promise<(PlainValidator | undefined)[]>}
         */
        getValidators(addresses) {
            const ret = wasm.client_getValidators(this.__wbg_ptr, addresses);
            return ret;
        }
        /**
         * This function is used to tell the network to (re)start connecting to peers.
         * This is could be used to tell the network to restart connection operations after
         * disconnect network is called.
         * @returns {Promise<void>}
         */
        connectNetwork() {
            const ret = wasm.client_connectNetwork(this.__wbg_ptr);
            return ret;
        }
        /**
         * Returns the block number of the current blockchain head.
         * @returns {Promise<number>}
         */
        getHeadHeight() {
            const ret = wasm.client_getHeadHeight(this.__wbg_ptr);
            return ret;
        }
        /**
         * Fetches the transaction details for the given transaction hash.
         * @param {string} hash
         * @returns {Promise<PlainTransactionDetails>}
         */
        getTransaction(hash) {
            const ptr0 = passStringToWasm0(hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.client_getTransaction(this.__wbg_ptr, ptr0, len0);
            return ret;
        }
        /**
         * Removes an event listener by its handle.
         * @param {number} handle
         * @returns {Promise<void>}
         */
        removeListener(handle) {
            const ret = wasm.client_removeListener(this.__wbg_ptr, handle);
            return ret;
        }
        /**
         * Returns the current address books peers.
         * Each peer will have one address and currently no guarantee for the usefulness of that address can be given.
         *
         * The resulting Array may be empty if there is no peers in the address book.
         * @returns {Promise<PlainPeerInfo[]>}
         */
        getAddressBook() {
            const ret = wasm.client_getAddressBook(this.__wbg_ptr);
            return ret;
        }
        /**
         * Sends a transaction to the network and returns {@link PlainTransactionDetails}.
         *
         * Throws in case of network errors.
         * @param {PlainTransaction | string | Uint8Array} transaction
         * @returns {Promise<PlainTransactionDetails>}
         */
        sendTransaction(transaction) {
            const ret = wasm.client_sendTransaction(this.__wbg_ptr, transaction);
            return ret;
        }
        /**
         * This function is used to tell the network to disconnect from every connected
         * peer and stop trying to connect to other peers.
         *
         * **Important**: this function returns when the signal to disconnect was sent,
         * before all peers actually disconnect. This means that in order to ensure the
         * network is disconnected, wait for all peers to disappear after calling.
         * @returns {Promise<void>}
         */
        disconnectNetwork() {
            const ret = wasm.client_disconnectNetwork(this.__wbg_ptr);
            return ret;
        }
        /**
         * Adds an event listener for transactions to and from the provided addresses.
         *
         * The listener is called for transactions when they are _included_ in the blockchain.
         * @param {(transaction: PlainTransactionDetails) => any} listener
         * @param {(string | Uint8Array)[]} addresses
         * @returns {Promise<number>}
         */
        addTransactionListener(listener, addresses) {
            const ret = wasm.client_addTransactionListener(this.__wbg_ptr, listener, addresses);
            return ret;
        }
        /**
         * Returns if the client currently has consensus with the network.
         * @returns {Promise<boolean>}
         */
        isConsensusEstablished() {
            const ret = wasm.client_isConsensusEstablished(this.__wbg_ptr);
            return ret;
        }
        /**
         * Adds an event listener for new blocks added to the blockchain.
         * @param {(hash: string, reason: string, reverted_blocks: string[], adopted_blocks: string[]) => any} listener
         * @returns {Promise<number>}
         */
        addHeadChangedListener(listener) {
            const ret = wasm.client_addHeadChangedListener(this.__wbg_ptr, listener);
            return ret;
        }
        /**
         * Adds an event listener for peer-change events, such as when a new peer joins, or a peer leaves.
         * @param {(peer_id: string, reason: 'joined' | 'left', peer_count: number, peer_info?: PlainPeerInfo) => any} listener
         * @returns {Promise<number>}
         */
        addPeerChangedListener(listener) {
            const ret = wasm.client_addPeerChangedListener(this.__wbg_ptr, listener);
            return ret;
        }
        /**
         * This function is used to query the network for transactions from and to a specific
         * address, that have been included in the chain.
         *
         * The obtained transactions are verified before being returned.
         *
         * If you already have transactions belonging to this address, you can provide some of that
         * information to reduce the amount of network requests made:
         * - Provide the `since_block_height` parameter to exclude any history from before
         *   that block height. You should be completely certain about its state. This should not be
         *   the last known block height, but an earlier block height that could not have been forked
         *   from (e.g. the last known election or checkpoint block).
         * - Provide a list of `known_transaction_details` to have them verified and/or broadcasted
         *   again.
         * - Provide a `start_at` parameter to start the query at a specific transaction hash
         *   (which will not be included). This hash must exist and the corresponding transaction
         *   must involve this address for the query to work correctly.
         *
         * Up to a `limit` number of transactions are returned from newest to oldest.
         * If the network does not have at least `min_peers` to query, an error is returned.
         * @param {string | Uint8Array} address
         * @param {number | null} [since_block_height]
         * @param {PlainTransactionDetails[] | null} [known_transaction_details]
         * @param {string | null} [start_at]
         * @param {number | null} [limit]
         * @param {number | null} [min_peers]
         * @returns {Promise<PlainTransactionDetails[]>}
         */
        getTransactionsByAddress(address, since_block_height, known_transaction_details, start_at, limit, min_peers) {
            var ptr0 = isLikeNone(start_at) ? 0 : passStringToWasm0(start_at, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len0 = WASM_VECTOR_LEN;
            const ret = wasm.client_getTransactionsByAddress(this.__wbg_ptr, address, isLikeNone(since_block_height) ? 0x100000001 : (since_block_height) >>> 0, isLikeNone(known_transaction_details) ? 0 : addToExternrefTable0(known_transaction_details), ptr0, len0, isLikeNone(limit) ? 0xFFFFFF : limit, isLikeNone(min_peers) ? 0x100000001 : (min_peers) >>> 0);
            return ret;
        }
        /**
         * Adds an event listener for consensus-change events, such as when consensus is established or lost.
         * @param {(state: ConsensusState) => any} listener
         * @returns {Promise<number>}
         */
        addConsensusChangedListener(listener) {
            const ret = wasm.client_addConsensusChangedListener(this.__wbg_ptr, listener);
            return ret;
        }
        /**
         * Returns a promise that resolves when the client has established consensus with the network.
         * @returns {Promise<void>}
         */
        waitForConsensusEstablished() {
            const ret = wasm.client_waitForConsensusEstablished(this.__wbg_ptr);
            return ret;
        }
        /**
         * This function is used to query the network for transaction receipts from and to a
         * specific address, that have been included in the chain.
         *
         * The obtained receipts are _not_ verified before being returned.
         *
         * Up to a `limit` number of transaction receipts are returned from newest to oldest.
         * It starts at the `start_at` transaction and goes backwards. If this hash does not exist
         * or does not belong to the address, an empty list is returned.
         * If the network does not have at least `min_peers` to query, then an error is returned.
         * @param {string | Uint8Array} address
         * @param {number | null} [limit]
         * @param {string | null} [start_at]
         * @param {number | null} [min_peers]
         * @returns {Promise<PlainTransactionReceipt[]>}
         */
        getTransactionReceiptsByAddress(address, limit, start_at, min_peers) {
            var ptr0 = isLikeNone(start_at) ? 0 : passStringToWasm0(start_at, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len0 = WASM_VECTOR_LEN;
            const ret = wasm.client_getTransactionReceiptsByAddress(this.__wbg_ptr, address, isLikeNone(limit) ? 0xFFFFFF : limit, ptr0, len0, isLikeNone(min_peers) ? 0x100000001 : (min_peers) >>> 0);
            return ret;
        }
        /**
         * Creates a new Client that automatically starts connecting to the network.
         * @param {PlainClientConfiguration} config
         * @returns {Promise<Client>}
         */
        static create(config) {
            const ret = wasm.client_create(config);
            return ret;
        }
        /**
         * Fetches a block by its hash.
         *
         * Throws if the client does not have the block.
         *
         * Fetching blocks from the network is not yet available.
         * @param {string} hash
         * @returns {Promise<PlainBlock>}
         */
        getBlock(hash) {
            const ptr0 = passStringToWasm0(hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.client_getBlock(this.__wbg_ptr, ptr0, len0);
            return ret;
        }
    }
    if (Symbol.dispose) Client.prototype[Symbol.dispose] = Client.prototype.free;
    __exports.Client = Client;

    /**
     * Use this to provide initialization-time configuration to the Client.
     * This is a simplified version of the configuration that is used for regular nodes,
     * since not all configuration knobs are available when running inside a browser.
     */
    class ClientConfiguration {
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            ClientConfigurationFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_clientconfiguration_free(ptr, 0);
        }
    }
    if (Symbol.dispose) ClientConfiguration.prototype[Symbol.dispose] = ClientConfiguration.prototype.free;
    __exports.ClientConfiguration = ClientConfiguration;

    /**
     * Utility class providing methods to parse Hashed Time Locked Contract transaction data and proofs.
     */
    class HashedTimeLockedContract {
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            HashedTimeLockedContractFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_hashedtimelockedcontract_free(ptr, 0);
        }
    }
    if (Symbol.dispose) HashedTimeLockedContract.prototype[Symbol.dispose] = HashedTimeLockedContract.prototype.free;
    __exports.HashedTimeLockedContract = HashedTimeLockedContract;

    /**
     * Policy constants
     */
    class Policy {
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            PolicyFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_policy_free(ptr, 0);
        }
        /**
         * Number of available validator slots. Note that a single validator may own several validator slots.
         * @returns {number}
         */
        static get SLOTS() {
            const ret = wasm.policy_wasm_slots();
            return ret;
        }
        /**
         * Returns the batch index at a given block number. The batch index is the number of a block relative
         * to the batch it is in. For example, the first block of any batch always has an batch index of 0.
         * @param {number} block_number
         * @returns {number}
         */
        static batchIndexAt(block_number) {
            const ret = wasm.policy_batchIndexAt(block_number);
            return ret >>> 0;
        }
        /**
         * Returns the epoch index at a given block number. The epoch index is the number of a block relative
         * to the epoch it is in. For example, the first block of any epoch always has an epoch index of 0.
         * @param {number} block_number
         * @returns {number}
         */
        static epochIndexAt(block_number) {
            const ret = wasm.policy_epochIndexAt(block_number);
            return ret >>> 0;
        }
        /**
         * Returns the block number of the first block of the given epoch (which is always a micro block).
         * If the index is out of bounds, None is returned
         * @param {number} epoch
         * @returns {number | undefined}
         */
        static firstBlockOf(epoch) {
            const ret = wasm.policy_firstBlockOf(epoch);
            return ret === 0x100000001 ? undefined : ret;
        }
        /**
         * Returns the block number of the macro block (checkpoint or election) of the given batch (which
         * is always the last block).
         * If the index is out of bounds, None is returned
         * @param {number} batch
         * @returns {number | undefined}
         */
        static macroBlockOf(batch) {
            const ret = wasm.policy_macroBlockOf(batch);
            return ret === 0x100000001 ? undefined : ret;
        }
        /**
         * Calculates f+1 slots which is the minimum number of slots necessary to be guaranteed to have at
         * least one honest slots. That's because from a total of 3f+1 slots at most f will be malicious.
         * It is calculated as `ceil(SLOTS/3)` and we use the formula `ceil(x/y) = (x+y-1)/y` for the
         * ceiling division.
         * @returns {number}
         */
        static get F_PLUS_ONE() {
            const ret = wasm.policy_wasm_f_plus_one();
            return ret;
        }
        /**
         * Returns the first block after the jail period of a given block number has ended.
         * @param {number} block_number
         * @returns {number}
         */
        static blockAfterJail(block_number) {
            const ret = wasm.policy_blockAfterJail(block_number);
            return ret >>> 0;
        }
        /**
         * Length of a batch including the macro block
         * @returns {number}
         */
        static get BLOCKS_PER_BATCH() {
            const ret = wasm.policy_blocks_per_batch();
            return ret >>> 0;
        }
        /**
         * Length of an epoch including the election block
         * @returns {number}
         */
        static get BLOCKS_PER_EPOCH() {
            const ret = wasm.policy_blocks_per_epoch();
            return ret >>> 0;
        }
        /**
         * Returns the block number (height) of the last macro block at a given block number (height).
         * If the given block number is a macro block, then it returns that block number.
         * @param {number} block_number
         * @returns {number}
         */
        static lastMacroBlock(block_number) {
            const ret = wasm.policy_lastMacroBlock(block_number);
            return ret >>> 0;
        }
        /**
         * The number of epochs a validator is put in jail for. The jailing only happens for severe offenses.
         * @returns {number}
         */
        static get JAIL_EPOCHS() {
            const ret = wasm.policy_wasm_jail_epochs();
            return ret >>> 0;
        }
        /**
         * How many batches constitute an epoch
         * @returns {number}
         */
        static get BATCHES_PER_EPOCH() {
            const ret = wasm.policy_batches_per_epoch();
            return ret;
        }
        /**
         * Returns the block number of the election macro block of the given epoch (which is always the last block).
         * If the index is out of bounds, None is returned
         * @param {number} epoch
         * @returns {number | undefined}
         */
        static electionBlockOf(epoch) {
            const ret = wasm.policy_electionBlockOf(epoch);
            return ret === 0x100000001 ? undefined : ret;
        }
        /**
         * Returns a boolean expressing if the block at a given block number (height) is a macro block.
         * @param {number} block_number
         * @returns {boolean}
         */
        static isMacroBlockAt(block_number) {
            const ret = wasm.policy_isMacroBlockAt(block_number);
            return ret !== 0;
        }
        /**
         * Returns a boolean expressing if the block at a given block number (height) is a micro block.
         * @param {number} block_number
         * @returns {boolean}
         */
        static isMicroBlockAt(block_number) {
            const ret = wasm.policy_isMicroBlockAt(block_number);
            return ret !== 0;
        }
        /**
         * Returns the block number (height) of the next macro block after a given block number (height).
         * If the given block number is a macro block, it returns the macro block after it.
         * @param {number} block_number
         * @returns {number}
         */
        static macroBlockAfter(block_number) {
            const ret = wasm.policy_macroBlockAfter(block_number);
            return ret >>> 0;
        }
        /**
         * Total supply in units.
         * @returns {bigint}
         */
        static get TOTAL_SUPPLY() {
            const ret = wasm.policy_wasm_total_supply();
            return BigInt.asUintN(64, ret);
        }
        /**
         * Returns the block number (height) of the preceding macro block before a given block number (height).
         * If the given block number is a macro block, it returns the macro block before it.
         * @param {number} block_number
         * @returns {number}
         */
        static macroBlockBefore(block_number) {
            const ret = wasm.policy_macroBlockBefore(block_number);
            return ret >>> 0;
        }
        /**
         * Returns the percentage reduction that should be applied to the rewards due to a delayed batch.
         * This function returns a float in the range [0, 1]
         * I.e 1 means that the full rewards should be given, whereas 0.5 means that half of the rewards should be given
         * The input to this function is the batch delay, in milliseconds
         * The function is: [(1 - MINIMUM_REWARDS_PERCENTAGE) * BLOCKS_DELAY_DECAY ^ (t^2)] + MINIMUM_REWARDS_PERCENTAGE
         * @param {bigint} delay
         * @returns {number}
         */
        static batchDelayPenalty(delay) {
            const ret = wasm.policy_batchDelayPenalty(delay);
            return ret;
        }
        /**
         * Returns the block number (height) of the last election macro block at a given block number (height).
         * If the given block number is an election macro block, then it returns that block number.
         * @param {number} block_number
         * @returns {number}
         */
        static lastElectionBlock(block_number) {
            const ret = wasm.policy_lastElectionBlock(block_number);
            return ret >>> 0;
        }
        /**
         * Calculates 2f+1 slots which is the minimum number of slots necessary to produce a macro block,
         * a skip block and other actions.
         * It is also the minimum number of slots necessary to be guaranteed to have a majority of honest
         * slots. That's because from a total of 3f+1 slots at most f will be malicious. If in a group of
         * 2f+1 slots we have f malicious ones (which is the worst case scenario), that still leaves us
         * with f+1 honest slots. Which is more than the f slots that are not in this group (which must all
         * be honest).
         * It is calculated as `ceil(SLOTS*2/3)` and we use the formula `ceil(x/y) = (x+y-1)/y` for the
         * ceiling division.
         * @returns {number}
         */
        static get TWO_F_PLUS_ONE() {
            const ret = wasm.policy_wasm_two_f_plus_one();
            return ret;
        }
        /**
         * Returns the number (height) of the next election macro block after a given block number (height).
         * @param {number} block_number
         * @returns {number}
         */
        static electionBlockAfter(block_number) {
            const ret = wasm.policy_electionBlockAfter(block_number);
            return ret >>> 0;
        }
        /**
         * Returns a boolean expressing if the batch at a given block number (height) is the first batch
         * of the epoch.
         * @param {number} block_number
         * @returns {boolean}
         */
        static firstBatchOfEpoch(block_number) {
            const ret = wasm.policy_firstBatchOfEpoch(block_number);
            return ret !== 0;
        }
        /**
         * Returns the block number of the first block of the given batch (which is always a micro block).
         * If the index is out of bounds, None is returned
         * @param {number} batch
         * @returns {number | undefined}
         */
        static firstBlockOfBatch(batch) {
            const ret = wasm.policy_firstBlockOfBatch(batch);
            return ret === 0x100000001 ? undefined : ret;
        }
        /**
         * Genesis block number
         * @returns {number}
         */
        static get GENESIS_BLOCK_NUMBER() {
            const ret = wasm.policy_genesis_block_number();
            return ret >>> 0;
        }
        /**
         * Returns a boolean expressing if the block at a given block number (height) is an election macro block.
         * @param {number} block_number
         * @returns {boolean}
         */
        static isElectionBlockAt(block_number) {
            const ret = wasm.policy_isElectionBlockAt(block_number);
            return ret !== 0;
        }
        /**
         * Returns the block number (height) of the preceding election macro block before a given block number (height).
         * If the given block number is an election macro block, it returns the election macro block before it.
         * @param {number} block_number
         * @returns {number}
         */
        static electionBlockBefore(block_number) {
            const ret = wasm.policy_electionBlockBefore(block_number);
            return ret >>> 0;
        }
        /**
         * Genesis block number
         * @returns {number}
         */
        static get MAX_SUPPORTED_VERSION() {
            const ret = wasm.policy_max_supported_version();
            return ret;
        }
        /**
         * Maximum size of accounts trie chunks.
         * @returns {number}
         */
        static get STATE_CHUNKS_MAX_SIZE() {
            const ret = wasm.policy_state_chunks_max_size();
            return ret >>> 0;
        }
        /**
         * This is the address for the coinbase. Note that this is not a real account, it is just the
         * address we use to denote that some coins originated from a coinbase event.
         * @returns {string}
         */
        static get COINBASE_ADDRESS() {
            let deferred1_0;
            let deferred1_1;
            try {
                const ret = wasm.policy_wasm_coinbase_address();
                deferred1_0 = ret[0];
                deferred1_1 = ret[1];
                return getStringFromWasm0(ret[0], ret[1]);
            } finally {
                wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
            }
        }
        /**
         * Minimum number of epochs that the ChainStore will store fully
         * @returns {number}
         */
        static get MIN_EPOCHS_STORED() {
            const ret = wasm.policy_wasm_min_epochs_stored();
            return ret >>> 0;
        }
        /**
         * The deposit necessary to create a validator in Lunas (1 NIM = 100,000 Lunas).
         * A validator is someone who actually participates in block production. They are akin to miners
         * in proof-of-work.
         * @returns {bigint}
         */
        static get VALIDATOR_DEPOSIT() {
            const ret = wasm.policy_wasm_validator_deposit();
            return BigInt.asUintN(64, ret);
        }
        /**
         * The maximum allowed size, in bytes, for a micro block body.
         * @returns {number}
         */
        static get MAX_SIZE_MICRO_BODY() {
            const ret = wasm.policy_wasm_max_size_micro_body();
            return ret >>> 0;
        }
        /**
         * The maximum drift, in milliseconds, that is allowed between any block's timestamp and the node's
         * system time. We only care about drifting to the future.
         * @returns {bigint}
         */
        static get TIMESTAMP_MAX_DRIFT() {
            const ret = wasm.policy_wasm_timestamp_max_drift();
            return BigInt.asUintN(64, ret);
        }
        /**
         * The optimal time in milliseconds between blocks (1s)
         * @returns {bigint}
         */
        static get BLOCK_SEPARATION_TIME() {
            const ret = wasm.policy_wasm_block_separation_time();
            return BigInt.asUintN(64, ret);
        }
        /**
         * Number of batches a transaction is valid with Albatross consensus.
         * @returns {number}
         */
        static get TRANSACTION_VALIDITY_WINDOW() {
            const ret = wasm.policy_transaction_validity_window();
            return ret >>> 0;
        }
        /**
         * The maximum size of the BLS public key cache.
         * @returns {number}
         */
        static get BLS_CACHE_MAX_CAPACITY() {
            const ret = wasm.policy_wasm_bls_cache_max_capacity();
            return ret >>> 0;
        }
        /**
         * Returns the first block after the reporting window of a given block number has ended.
         * @param {number} block_number
         * @returns {number}
         */
        static blockAfterReportingWindow(block_number) {
            const ret = wasm.policy_blockAfterReportingWindow(block_number);
            return ret >>> 0;
        }
        /**
         * Maximum size of history chunks.
         * 25 MB.
         * @returns {bigint}
         */
        static get HISTORY_CHUNKS_MAX_SIZE() {
            const ret = wasm.policy_wasm_history_chunks_max_size();
            return BigInt.asUintN(64, ret);
        }
        /**
         * This is the address for the staking contract.
         * @returns {string}
         */
        static get STAKING_CONTRACT_ADDRESS() {
            let deferred1_0;
            let deferred1_1;
            try {
                const ret = wasm.policy_wasm_staking_contract_address();
                deferred1_0 = ret[0];
                deferred1_1 = ret[1];
                return getStringFromWasm0(ret[0], ret[1]);
            } finally {
                wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
            }
        }
        /**
         * Returns the block height for the last block of the reporting window of a given block number.
         * Note: This window is meant for reporting malicious behaviour (aka `jailable` behaviour).
         * @param {number} block_number
         * @returns {number}
         */
        static lastBlockOfReportingWindow(block_number) {
            const ret = wasm.policy_lastBlockOfReportingWindow(block_number);
            return ret >>> 0;
        }
        /**
         * The minimum timeout in milliseconds for a validator to produce a block (4s)
         * @returns {bigint}
         */
        static get MIN_PRODUCER_TIMEOUT() {
            const ret = wasm.policy_wasm_min_block_producer_timeout();
            return BigInt.asUintN(64, ret);
        }
        /**
         * The minimum rewards percentage that we allow
         * @returns {number}
         */
        static get MINIMUM_REWARDS_PERCENTAGE() {
            const ret = wasm.policy_wasm_minimum_rewards_percentage();
            return ret;
        }
        /**
         * Number of blocks a transaction is valid with Albatross consensus.
         * @returns {number}
         */
        static get TRANSACTION_VALIDITY_WINDOW_BLOCKS() {
            const ret = wasm.policy_transaction_validity_window_blocks();
            return ret >>> 0;
        }
        /**
         * Returns the batch number at a given `block_number` (height)
         * @param {number} block_number
         * @returns {number}
         */
        static batchAt(block_number) {
            const ret = wasm.policy_batchAt(block_number);
            return ret >>> 0;
        }
        /**
         * Returns the epoch number at a given block number (height).
         * @param {number} block_number
         * @returns {number}
         */
        static epochAt(block_number) {
            const ret = wasm.policy_epochAt(block_number);
            return ret >>> 0;
        }
        /**
         * Returns the supply at a given time (as Unix time) in Lunas (1 NIM = 100,000 Lunas). It is
         * calculated using the following formula:
         * ```text
         * supply(t) = total_supply - (total_supply - genesis_supply) * supply_decay^t
         * ```
         * Where t is the time in milliseconds since the PoS genesis block and `genesis_supply` is the supply at
         * the genesis of the Nimiq 2.0 chain.
         * @param {bigint} genesis_supply
         * @param {bigint} genesis_time
         * @param {bigint} current_time
         * @returns {bigint}
         */
        static supplyAt(genesis_supply, genesis_time, current_time) {
            const ret = wasm.policy_supplyAt(genesis_supply, genesis_time, current_time);
            return BigInt.asUintN(64, ret);
        }
    }
    if (Symbol.dispose) Policy.prototype[Symbol.dispose] = Policy.prototype.free;
    __exports.Policy = Policy;

    /**
     * A signature proof represents a signature together with its public key and the public key's merkle path.
     * It is used as the proof for transactions.
     */
    class SignatureProof {
        static __wrap(ptr) {
            ptr = ptr >>> 0;
            const obj = Object.create(SignatureProof.prototype);
            obj.__wbg_ptr = ptr;
            SignatureProofFinalization.register(obj, obj.__wbg_ptr, obj);
            return obj;
        }
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            SignatureProofFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_signatureproof_free(ptr, 0);
        }
        /**
         * Deserializes a signature proof from a byte array.
         * @param {Uint8Array} bytes
         * @returns {SignatureProof}
         */
        static deserialize(bytes) {
            const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.signatureproof_deserialize(ptr0, len0);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return SignatureProof.__wrap(ret[0]);
        }
    }
    if (Symbol.dispose) SignatureProof.prototype[Symbol.dispose] = SignatureProof.prototype.free;
    __exports.SignatureProof = SignatureProof;

    /**
     * Utility class providing methods to parse Staking Contract transaction data and proofs.
     */
    class StakingContract {
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            StakingContractFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_stakingcontract_free(ptr, 0);
        }
    }
    if (Symbol.dispose) StakingContract.prototype[Symbol.dispose] = StakingContract.prototype.free;
    __exports.StakingContract = StakingContract;

    /**
     * Transactions describe a transfer of value, usually from the sender to the recipient.
     * However, transactions can also have no value, when they are used to _signal_ a change in the staking contract.
     *
     * Transactions can be used to create contracts, such as vesting contracts and HTLCs.
     *
     * Transactions require a valid signature proof over their serialized content.
     * Furthermore, transactions are only valid for 2 hours after their validity-start block height.
     */
    class Transaction {
        static __wrap(ptr) {
            ptr = ptr >>> 0;
            const obj = Object.create(Transaction.prototype);
            obj.__wbg_ptr = ptr;
            TransactionFinalization.register(obj, obj.__wbg_ptr, obj);
            return obj;
        }
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            TransactionFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_transaction_free(ptr, 0);
        }
        /**
         * Parses a transaction from a plain object.
         *
         * Throws when a transaction cannot be parsed from the argument.
         * @param {PlainTransaction} plain
         * @returns {Transaction}
         */
        static fromPlain(plain) {
            const ret = wasm.transaction_fromPlain(plain);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return Transaction.__wrap(ret[0]);
        }
        /**
         * The transaction's network ID.
         * @returns {number}
         */
        get networkId() {
            const ret = wasm.transaction_networkId(this.__wbg_ptr);
            return ret;
        }
        /**
         * Deserializes a transaction from a byte array.
         * @param {Uint8Array} bytes
         * @returns {Transaction}
         */
        static deserialize(bytes) {
            const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.transaction_deserialize(ptr0, len0);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return Transaction.__wrap(ret[0]);
        }
        /**
         * Tests if the transaction is valid at the specified block height.
         * @param {number} block_height
         * @returns {boolean}
         */
        isValidAt(block_height) {
            const ret = wasm.transaction_isValidAt(this.__wbg_ptr, block_height);
            return ret !== 0;
        }
        /**
         * The transaction's sender data as a byte array.
         * @returns {Uint8Array}
         */
        get senderData() {
            const ret = wasm.transaction_senderData(this.__wbg_ptr);
            var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
            return v1;
        }
        /**
         * The transaction's sender {@link AccountType}.
         * @returns {AccountType}
         */
        get senderType() {
            const ret = wasm.transaction_senderType(this.__wbg_ptr);
            return ret;
        }
        /**
         * The transaction's fee per byte in luna (NIM's smallest unit).
         * @returns {number}
         */
        get feePerByte() {
            const ret = wasm.transaction_feePerByte(this.__wbg_ptr);
            return ret;
        }
        /**
         * The transaction's data as a byte array.
         * @returns {Uint8Array}
         */
        get data() {
            const ret = wasm.transaction_data(this.__wbg_ptr);
            var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
            return v1;
        }
        /**
         * The transaction's recipient {@link AccountType}.
         * @returns {AccountType}
         */
        get recipientType() {
            const ret = wasm.transaction_recipientType(this.__wbg_ptr);
            return ret;
        }
        /**
         * The transaction's byte size.
         * @returns {number}
         */
        get serializedSize() {
            const ret = wasm.transaction_serializedSize(this.__wbg_ptr);
            return ret >>> 0;
        }
        /**
         * Serializes the transaction's content to be used for creating its signature.
         * @returns {Uint8Array}
         */
        serializeContent() {
            const ret = wasm.transaction_serializeContent(this.__wbg_ptr);
            var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
            return v1;
        }
        /**
         * Set the transaction's data
         * @param {Uint8Array} data
         */
        set data(data) {
            const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
            const len0 = WASM_VECTOR_LEN;
            wasm.transaction_set_data(this.__wbg_ptr, ptr0, len0);
        }
        /**
         * The transaction's validity-start height. The transaction is valid for 2 hours after this block height.
         * @returns {number}
         */
        get validityStartHeight() {
            const ret = wasm.transaction_validityStartHeight(this.__wbg_ptr);
            return ret >>> 0;
        }
        /**
         * Returns the address of the contract that is created with this transaction.
         * @returns {Address}
         */
        getContractCreationAddress() {
            const ret = wasm.transaction_getContractCreationAddress(this.__wbg_ptr);
            return Address.__wrap(ret);
        }
        /**
         * The transaction's fee in luna (NIM's smallest unit).
         * @returns {bigint}
         */
        get fee() {
            const ret = wasm.transaction_fee(this.__wbg_ptr);
            return BigInt.asUintN(64, ret);
        }
        /**
         * Creates a new unsigned transaction that transfers `value` amount of luna (NIM's smallest unit)
         * from the sender to the recipient, where both sender and recipient can be any account type,
         * and custom extra data can be added to the transaction.
         *
         * ### Basic transactions
         * If both the sender and recipient types are omitted or `0` and both data and flags are empty,
         * a smaller basic transaction is created.
         *
         * ### Extended transactions
         * If no flags are given, but sender type is not basic (`0`) or data is set, an extended
         * transaction is created.
         *
         * ### Contract creation transactions
         * To create a new vesting or HTLC contract, set `flags` to `0b1` and specify the contract
         * type as the `recipient_type`: `1` for vesting, `2` for HTLC. The `data` bytes must have
         * the correct format of contract creation data for the respective contract type.
         *
         * ### Signaling transactions
         * To interact with the staking contract, signaling transaction are often used to not
         * transfer any value, but to simply _signal_ a state change instead, such as changing one's
         * delegation from one validator to another. To create such a transaction, set `flags` to `
         * 0b10` and populate the `data` bytes accordingly.
         *
         * The returned transaction is not yet signed. You can sign it e.g. with `tx.sign(keyPair)`.
         *
         * Throws when an account type is unknown, the numbers given for value and fee do not fit
         * within a u64 or the networkId is unknown. Also throws when no data or recipient type is
         * given for contract creation transactions, or no data is given for signaling transactions.
         * @param {Address} sender
         * @param {number | null | undefined} sender_type
         * @param {Uint8Array | null | undefined} sender_data
         * @param {Address} recipient
         * @param {number | null | undefined} recipient_type
         * @param {Uint8Array | null | undefined} recipient_data
         * @param {bigint} value
         * @param {bigint} fee
         * @param {number | null | undefined} flags
         * @param {number} validity_start_height
         * @param {number} network_id
         */
        constructor(sender, sender_type, sender_data, recipient, recipient_type, recipient_data, value, fee, flags, validity_start_height, network_id) {
            _assertClass(sender, Address);
            var ptr0 = isLikeNone(sender_data) ? 0 : passArray8ToWasm0(sender_data, wasm.__wbindgen_malloc);
            var len0 = WASM_VECTOR_LEN;
            _assertClass(recipient, Address);
            var ptr1 = isLikeNone(recipient_data) ? 0 : passArray8ToWasm0(recipient_data, wasm.__wbindgen_malloc);
            var len1 = WASM_VECTOR_LEN;
            const ret = wasm.transaction_new(sender.__wbg_ptr, isLikeNone(sender_type) ? 0xFFFFFF : sender_type, ptr0, len0, recipient.__wbg_ptr, isLikeNone(recipient_type) ? 0xFFFFFF : recipient_type, ptr1, len1, value, fee, isLikeNone(flags) ? 0xFFFFFF : flags, validity_start_height, network_id);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            this.__wbg_ptr = ret[0] >>> 0;
            TransactionFinalization.register(this, this.__wbg_ptr, this);
            return this;
        }
        /**
         * Computes the transaction's hash, which is used as its unique identifier on the blockchain.
         * @returns {string}
         */
        hash() {
            let deferred1_0;
            let deferred1_1;
            try {
                const ret = wasm.transaction_hash(this.__wbg_ptr);
                deferred1_0 = ret[0];
                deferred1_1 = ret[1];
                return getStringFromWasm0(ret[0], ret[1]);
            } finally {
                wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
            }
        }
        /**
         * The transaction's flags: `0b1` = contract creation, `0b10` = signaling.
         * @returns {TransactionFlag}
         */
        get flags() {
            const ret = wasm.transaction_flags(this.__wbg_ptr);
            return ret;
        }
        /**
         * The transaction's signature proof as a byte array.
         * @returns {Uint8Array}
         */
        get proof() {
            const ret = wasm.transaction_proof(this.__wbg_ptr);
            var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
            return v1;
        }
        /**
         * The transaction's value in luna (NIM's smallest unit).
         * @returns {bigint}
         */
        get value() {
            const ret = wasm.transaction_value(this.__wbg_ptr);
            return BigInt.asUintN(64, ret);
        }
        /**
         * The transaction's {@link TransactionFormat}.
         * @returns {TransactionFormat}
         */
        get format() {
            const ret = wasm.transaction_format(this.__wbg_ptr);
            return ret;
        }
        /**
         * The transaction's sender address.
         * @returns {Address}
         */
        get sender() {
            const ret = wasm.transaction_sender(this.__wbg_ptr);
            return Address.__wrap(ret);
        }
        /**
         * Serializes the transaction into a HEX string.
         * @returns {string}
         */
        toHex() {
            let deferred1_0;
            let deferred1_1;
            try {
                const ret = wasm.transaction_toHex(this.__wbg_ptr);
                deferred1_0 = ret[0];
                deferred1_1 = ret[1];
                return getStringFromWasm0(ret[0], ret[1]);
            } finally {
                wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
            }
        }
        /**
         * Verifies that a transaction has valid properties and a valid signature proof.
         * Optionally checks if the transaction is valid on the provided network.
         *
         * **Throws with any transaction validity error.** Returns without exception if the transaction is valid.
         *
         * Throws when the given networkId is unknown.
         * @param {number | null} [network_id]
         */
        verify(network_id) {
            const ret = wasm.transaction_verify(this.__wbg_ptr, isLikeNone(network_id) ? 0xFFFFFF : network_id);
            if (ret[1]) {
                throw takeFromExternrefTable0(ret[0]);
            }
        }
        /**
         * Parses a transaction from a {@link Transaction} instance, a plain object, a hex string
         * representation, or a byte array.
         *
         * Throws when a transaction cannot be parsed from the argument.
         * @param {PlainTransaction | string | Uint8Array} tx
         * @returns {Transaction}
         */
        static fromAny(tx) {
            const ret = wasm.transaction_fromAny(tx);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return Transaction.__wrap(ret[0]);
        }
        /**
         * Creates a JSON-compatible plain object representing the transaction.
         * @param {number | null} [genesis_block_number]
         * @param {bigint | null} [genesis_timestamp]
         * @returns {PlainTransaction}
         */
        toPlain(genesis_block_number, genesis_timestamp) {
            const ret = wasm.transaction_toPlain(this.__wbg_ptr, isLikeNone(genesis_block_number) ? 0x100000001 : (genesis_block_number) >>> 0, !isLikeNone(genesis_timestamp), isLikeNone(genesis_timestamp) ? BigInt(0) : genesis_timestamp);
            if (ret[2]) {
                throw takeFromExternrefTable0(ret[1]);
            }
            return takeFromExternrefTable0(ret[0]);
        }
        /**
         * The transaction's recipient address.
         * @returns {Address}
         */
        get recipient() {
            const ret = wasm.transaction_recipient(this.__wbg_ptr);
            return Address.__wrap(ret);
        }
        /**
         * Serializes the transaction to a byte array.
         * @returns {Uint8Array}
         */
        serialize() {
            const ret = wasm.transaction_serialize(this.__wbg_ptr);
            var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
            return v1;
        }
        /**
         * Set the transaction's signature proof.
         * @param {Uint8Array} proof
         */
        set proof(proof) {
            const ptr0 = passArray8ToWasm0(proof, wasm.__wbindgen_malloc);
            const len0 = WASM_VECTOR_LEN;
            wasm.transaction_set_proof(this.__wbg_ptr, ptr0, len0);
        }
    }
    if (Symbol.dispose) Transaction.prototype[Symbol.dispose] = Transaction.prototype.free;
    __exports.Transaction = Transaction;

    /**
     * A transaction flag signals a special purpose of the transaction. `ContractCreation` must be set
     * to create new vesting contracts or HTLCs. `Signaling` must be set to interact with the staking
     * contract for non-value transactions. All other transactions' flag is set to `None`.
     * @enum {0 | 1 | 2}
     */
    const TransactionFlag = Object.freeze({
        None: 0, "0": "None",
        ContractCreation: 1, "1": "ContractCreation",
        Signaling: 2, "2": "Signaling",
    });
    __exports.TransactionFlag = TransactionFlag;

    /**
     * @enum {0 | 1}
     */
    const TransactionFormat = Object.freeze({
        Basic: 0, "0": "Basic",
        Extended: 1, "1": "Extended",
    });
    __exports.TransactionFormat = TransactionFormat;

    /**
     * Utility class providing methods to parse Vesting Contract transaction data and proofs.
     */
    class VestingContract {
        __destroy_into_raw() {
            const ptr = this.__wbg_ptr;
            this.__wbg_ptr = 0;
            VestingContractFinalization.unregister(this);
            return ptr;
        }
        free() {
            const ptr = this.__destroy_into_raw();
            wasm.__wbg_vestingcontract_free(ptr, 0);
        }
    }
    if (Symbol.dispose) VestingContract.prototype[Symbol.dispose] = VestingContract.prototype.free;
    __exports.VestingContract = VestingContract;

    const EXPECTED_RESPONSE_TYPES = new Set(['basic', 'cors', 'default']);

    async function __wbg_load(module, imports) {
        if (typeof Response === 'function' && module instanceof Response) {
            if (typeof WebAssembly.instantiateStreaming === 'function') {
                try {
                    return await WebAssembly.instantiateStreaming(module, imports);
                } catch (e) {
                    const validResponse = module.ok && EXPECTED_RESPONSE_TYPES.has(module.type);

                    if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                        console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                    } else {
                        throw e;
                    }
                }
            }

            const bytes = await module.arrayBuffer();
            return await WebAssembly.instantiate(bytes, imports);
        } else {
            const instance = await WebAssembly.instantiate(module, imports);

            if (instance instanceof WebAssembly.Instance) {
                return { instance, module };
            } else {
                return instance;
            }
        }
    }

    function __wbg_get_imports() {
        const imports = {};
        imports.wbg = {};
        imports.wbg.__wbg_Error_52673b7de5a0ca89 = function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        };
        imports.wbg.__wbg_Number_2d1dcfcf4ec51736 = function(arg0) {
            const ret = Number(arg0);
            return ret;
        };
        imports.wbg.__wbg_String_8f0eb39a4a4c2f66 = function(arg0, arg1) {
            const ret = String(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        };
        imports.wbg.__wbg_WorkerGlobalScope_68dbbc2404209578 = function(arg0) {
            const ret = arg0.WorkerGlobalScope;
            return ret;
        };
        imports.wbg.__wbg___wbindgen_bigint_get_as_i64_6e32f5e6aff02e1d = function(arg0, arg1) {
            const v = arg1;
            const ret = typeof(v) === 'bigint' ? v : undefined;
            getDataViewMemory0().setBigInt64(arg0 + 8 * 1, isLikeNone(ret) ? BigInt(0) : ret, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        };
        imports.wbg.__wbg___wbindgen_boolean_get_dea25b33882b895b = function(arg0) {
            const v = arg0;
            const ret = typeof(v) === 'boolean' ? v : undefined;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        };
        imports.wbg.__wbg___wbindgen_debug_string_adfb662ae34724b6 = function(arg0, arg1) {
            const ret = debugString(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        };
        imports.wbg.__wbg___wbindgen_in_0d3e1e8f0c669317 = function(arg0, arg1) {
            const ret = arg0 in arg1;
            return ret;
        };
        imports.wbg.__wbg___wbindgen_is_bigint_0e1a2e3f55cfae27 = function(arg0) {
            const ret = typeof(arg0) === 'bigint';
            return ret;
        };
        imports.wbg.__wbg___wbindgen_is_function_8d400b8b1af978cd = function(arg0) {
            const ret = typeof(arg0) === 'function';
            return ret;
        };
        imports.wbg.__wbg___wbindgen_is_null_dfda7d66506c95b5 = function(arg0) {
            const ret = arg0 === null;
            return ret;
        };
        imports.wbg.__wbg___wbindgen_is_object_ce774f3490692386 = function(arg0) {
            const val = arg0;
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        };
        imports.wbg.__wbg___wbindgen_is_string_704ef9c8fc131030 = function(arg0) {
            const ret = typeof(arg0) === 'string';
            return ret;
        };
        imports.wbg.__wbg___wbindgen_is_undefined_f6b95eab589e0269 = function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        };
        imports.wbg.__wbg___wbindgen_jsval_eq_b6101cc9cef1fe36 = function(arg0, arg1) {
            const ret = arg0 === arg1;
            return ret;
        };
        imports.wbg.__wbg___wbindgen_jsval_loose_eq_766057600fdd1b0d = function(arg0, arg1) {
            const ret = arg0 == arg1;
            return ret;
        };
        imports.wbg.__wbg___wbindgen_number_get_9619185a74197f95 = function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        };
        imports.wbg.__wbg___wbindgen_string_get_a2a31e16edf96e42 = function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        };
        imports.wbg.__wbg___wbindgen_throw_dd24417ed36fc46e = function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        };
        imports.wbg.__wbg__wbg_cb_unref_87dfb5aaa0cbcea7 = function(arg0) {
            arg0._wbg_cb_unref();
        };
        imports.wbg.__wbg_addEventListener_b781892293219ab6 = function() { return handleError(function (arg0, arg1, arg2, arg3) {
            arg0.addEventListener(getStringFromWasm0(arg1, arg2), arg3);
        }, arguments) };
        imports.wbg.__wbg_apply_52e9ae668d017009 = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.apply(arg1, arg2);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_bufferedAmount_a7b776e2edc9677b = function(arg0) {
            const ret = arg0.bufferedAmount;
            return ret;
        };
        imports.wbg.__wbg_call_3020136f7a2d6e44 = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.call(arg1, arg2);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_call_abb4ff46ce38be40 = function() { return handleError(function (arg0, arg1) {
            const ret = arg0.call(arg1);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_clearInterval_04be3b7c0d091a56 = function(arg0, arg1) {
            arg0.clearInterval(arg1);
        };
        imports.wbg.__wbg_clearInterval_45ac4607741420fd = function(arg0, arg1) {
            arg0.clearInterval(arg1);
        };
        imports.wbg.__wbg_clearInterval_dd1e598f425db353 = function(arg0) {
            const ret = clearInterval(arg0);
            return ret;
        };
        imports.wbg.__wbg_clearTimeout_5a54f8841c30079a = function(arg0) {
            const ret = clearTimeout(arg0);
            return ret;
        };
        imports.wbg.__wbg_clearTimeout_96804de0ab838f26 = function(arg0) {
            const ret = clearTimeout(arg0);
            return ret;
        };
        imports.wbg.__wbg_client_new = function(arg0) {
            const ret = Client.__wrap(arg0);
            return ret;
        };
        imports.wbg.__wbg_close_cf7ef4e294ac3858 = function(arg0) {
            arg0.close();
        };
        imports.wbg.__wbg_close_ff2e6995683b2ad9 = function() { return handleError(function (arg0, arg1, arg2, arg3) {
            arg0.close(arg1, getStringFromWasm0(arg2, arg3));
        }, arguments) };
        imports.wbg.__wbg_createIndex_3889f4177a3fa5d0 = function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            const ret = arg0.createIndex(getStringFromWasm0(arg1, arg2), arg3, arg4);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_createIndex_3c576f3c5564f5d7 = function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.createIndex(getStringFromWasm0(arg1, arg2), arg3);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_createObjectStore_cbdcc26f3aae8530 = function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.createObjectStore(getStringFromWasm0(arg1, arg2), arg3);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_crypto_574e78ad8b13b65f = function(arg0) {
            const ret = arg0.crypto;
            return ret;
        };
        imports.wbg.__wbg_data_8bf4ae669a78a688 = function(arg0) {
            const ret = arg0.data;
            return ret;
        };
        imports.wbg.__wbg_debug_9ad80675faf0c9cf = function(arg0, arg1, arg2, arg3) {
            console.debug(arg0, arg1, arg2, arg3);
        };
        imports.wbg.__wbg_debug_9d0c87ddda3dc485 = function(arg0) {
            console.debug(arg0);
        };
        imports.wbg.__wbg_deleteIndex_5cd5c1a016293bf2 = function() { return handleError(function (arg0, arg1, arg2) {
            arg0.deleteIndex(getStringFromWasm0(arg1, arg2));
        }, arguments) };
        imports.wbg.__wbg_deleteObjectStore_88e9fff1fbbc6189 = function() { return handleError(function (arg0, arg1, arg2) {
            arg0.deleteObjectStore(getStringFromWasm0(arg1, arg2));
        }, arguments) };
        imports.wbg.__wbg_done_62ea16af4ce34b24 = function(arg0) {
            const ret = arg0.done;
            return ret;
        };
        imports.wbg.__wbg_entries_83c79938054e065f = function(arg0) {
            const ret = Object.entries(arg0);
            return ret;
        };
        imports.wbg.__wbg_error_7bc7d576a6aaf855 = function(arg0) {
            console.error(arg0);
        };
        imports.wbg.__wbg_error_7fe4580410ec1f12 = function(arg0) {
            const ret = arg0.error;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        };
        imports.wbg.__wbg_error_ad02a286da74488a = function() { return handleError(function (arg0) {
            const ret = arg0.error;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments) };
        imports.wbg.__wbg_error_ad1ecdacd1bb600d = function(arg0, arg1, arg2, arg3) {
            console.error(arg0, arg1, arg2, arg3);
        };
        imports.wbg.__wbg_from_29a8414a7a7cd19d = function(arg0) {
            const ret = Array.from(arg0);
            return ret;
        };
        imports.wbg.__wbg_getAll_07e3f1f333b88a79 = function() { return handleError(function (arg0) {
            const ret = arg0.getAll();
            return ret;
        }, arguments) };
        imports.wbg.__wbg_getAll_3bdb9c34a1656eda = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.getAll(arg1, arg2 >>> 0);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_getAll_48e288420773a079 = function() { return handleError(function (arg0, arg1) {
            const ret = arg0.getAll(arg1);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_getRandomValues_1c61fac11405ffdc = function() { return handleError(function (arg0, arg1) {
            globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
        }, arguments) };
        imports.wbg.__wbg_getRandomValues_b8f5dbd5f3995a9e = function() { return handleError(function (arg0, arg1) {
            arg0.getRandomValues(arg1);
        }, arguments) };
        imports.wbg.__wbg_getTime_ad1e9878a735af08 = function(arg0) {
            const ret = arg0.getTime();
            return ret;
        };
        imports.wbg.__wbg_get_6b7bd52aca3f9671 = function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        };
        imports.wbg.__wbg_get_985f6dca0ce6b776 = function(arg0, arg1, arg2) {
            const ret = arg1[arg2 >>> 0];
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        };
        imports.wbg.__wbg_get_af9dab7e9603ea93 = function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_get_with_ref_key_1dc361bd10053bfe = function(arg0, arg1) {
            const ret = arg0[arg1];
            return ret;
        };
        imports.wbg.__wbg_indexNames_417264eefae70daa = function(arg0) {
            const ret = arg0.indexNames;
            return ret;
        };
        imports.wbg.__wbg_index_6af68133e0cdd5f8 = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.index(getStringFromWasm0(arg1, arg2));
            return ret;
        }, arguments) };
        imports.wbg.__wbg_info_b7fa8ce2e59d29c6 = function(arg0, arg1, arg2, arg3) {
            console.info(arg0, arg1, arg2, arg3);
        };
        imports.wbg.__wbg_info_ce6bcc489c22f6f0 = function(arg0) {
            console.info(arg0);
        };
        imports.wbg.__wbg_instanceof_ArrayBuffer_f3320d2419cd0355 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof ArrayBuffer;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_IdbDatabase_f4e157055e32c479 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBDatabase;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_IdbFactory_4130e795041912c6 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBFactory;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_IdbOpenDbRequest_e4a587961e53201e = function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBOpenDBRequest;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_IdbRequest_9000a361b4bf0dc6 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBRequest;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_IdbTransaction_920b7152b18630c7 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBTransaction;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_Map_084be8da74364158 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof Map;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_Uint8Array_da54ccc9d3e09434 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof Uint8Array;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_instanceof_Window_b5cf7783caa68180 = function(arg0) {
            let result;
            try {
                result = arg0 instanceof Window;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        };
        imports.wbg.__wbg_isArray_51fd9e6422c0a395 = function(arg0) {
            const ret = Array.isArray(arg0);
            return ret;
        };
        imports.wbg.__wbg_isSafeInteger_ae7d3f054d55fa16 = function(arg0) {
            const ret = Number.isSafeInteger(arg0);
            return ret;
        };
        imports.wbg.__wbg_is_928aa29d71e75457 = function(arg0, arg1) {
            const ret = Object.is(arg0, arg1);
            return ret;
        };
        imports.wbg.__wbg_iterator_27b7c8b35ab3e86b = function() {
            const ret = Symbol.iterator;
            return ret;
        };
        imports.wbg.__wbg_keyPath_676d41bf4f287b17 = function() { return handleError(function (arg0) {
            const ret = arg0.keyPath;
            return ret;
        }, arguments) };
        imports.wbg.__wbg_length_22ac23eaec9d8053 = function(arg0) {
            const ret = arg0.length;
            return ret;
        };
        imports.wbg.__wbg_length_9f7c82a979890e31 = function(arg0) {
            const ret = arg0.length;
            return ret;
        };
        imports.wbg.__wbg_length_d45040a40c570362 = function(arg0) {
            const ret = arg0.length;
            return ret;
        };
        imports.wbg.__wbg_msCrypto_a61aeb35a24c1329 = function(arg0) {
            const ret = arg0.msCrypto;
            return ret;
        };
        imports.wbg.__wbg_multiEntry_5d9dbb8b1d312b4a = function(arg0) {
            const ret = arg0.multiEntry;
            return ret;
        };
        imports.wbg.__wbg_new_0_23cedd11d9b40c9d = function() {
            const ret = new Date();
            return ret;
        };
        imports.wbg.__wbg_new_1ba21ce319a06297 = function() {
            const ret = new Object();
            return ret;
        };
        imports.wbg.__wbg_new_25f239778d6112b9 = function() {
            const ret = new Array();
            return ret;
        };
        imports.wbg.__wbg_new_6421f6084cc5bc5a = function(arg0) {
            const ret = new Uint8Array(arg0);
            return ret;
        };
        imports.wbg.__wbg_new_7c30d1f874652e62 = function() { return handleError(function (arg0, arg1) {
            const ret = new WebSocket(getStringFromWasm0(arg0, arg1));
            return ret;
        }, arguments) };
        imports.wbg.__wbg_new_ff12d2b041fb48f1 = function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen__convert__closures_____invoke__h798fb1b92cb4e45e(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return ret;
            } finally {
                state0.a = state0.b = 0;
            }
        };
        imports.wbg.__wbg_new_no_args_cb138f77cf6151ee = function(arg0, arg1) {
            const ret = new Function(getStringFromWasm0(arg0, arg1));
            return ret;
        };
        imports.wbg.__wbg_new_with_length_aa5eaf41d35235e5 = function(arg0) {
            const ret = new Uint8Array(arg0 >>> 0);
            return ret;
        };
        imports.wbg.__wbg_next_138a17bbf04e926c = function(arg0) {
            const ret = arg0.next;
            return ret;
        };
        imports.wbg.__wbg_next_3cfe5c0fe2a4cc53 = function() { return handleError(function (arg0) {
            const ret = arg0.next();
            return ret;
        }, arguments) };
        imports.wbg.__wbg_node_905d3e251edff8a2 = function(arg0) {
            const ret = arg0.node;
            return ret;
        };
        imports.wbg.__wbg_now_2c95c9de01293173 = function(arg0) {
            const ret = arg0.now();
            return ret;
        };
        imports.wbg.__wbg_now_69d776cd24f5215b = function() {
            const ret = Date.now();
            return ret;
        };
        imports.wbg.__wbg_now_8cf15d6e317793e1 = function(arg0) {
            const ret = arg0.now();
            return ret;
        };
        imports.wbg.__wbg_objectStoreNames_90900f9a531513ac = function(arg0) {
            const ret = arg0.objectStoreNames;
            return ret;
        };
        imports.wbg.__wbg_objectStore_da9a077b8849dbe9 = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.objectStore(getStringFromWasm0(arg1, arg2));
            return ret;
        }, arguments) };
        imports.wbg.__wbg_open_0d7b85f4c0a38ffe = function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.open(getStringFromWasm0(arg1, arg2), arg3 >>> 0);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_open_2a2740c93beabe29 = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.open(getStringFromWasm0(arg1, arg2));
            return ret;
        }, arguments) };
        imports.wbg.__wbg_performance_7a3ffd0b17f663ad = function(arg0) {
            const ret = arg0.performance;
            return ret;
        };
        imports.wbg.__wbg_process_dc0fbacc7c1c06f7 = function(arg0) {
            const ret = arg0.process;
            return ret;
        };
        imports.wbg.__wbg_prototypesetcall_dfe9b766cdc1f1fd = function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        };
        imports.wbg.__wbg_push_7d9be8f38fc13975 = function(arg0, arg1) {
            const ret = arg0.push(arg1);
            return ret;
        };
        imports.wbg.__wbg_put_d3ad5a2a0698e185 = function() { return handleError(function (arg0, arg1) {
            const ret = arg0.put(arg1);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_put_d40a68e5a8902a46 = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.put(arg1, arg2);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_queueMicrotask_9b549dfce8865860 = function(arg0) {
            const ret = arg0.queueMicrotask;
            return ret;
        };
        imports.wbg.__wbg_queueMicrotask_fca69f5bfad613a5 = function(arg0) {
            queueMicrotask(arg0);
        };
        imports.wbg.__wbg_randomFillSync_ac0988aba3254290 = function() { return handleError(function (arg0, arg1) {
            arg0.randomFillSync(arg1);
        }, arguments) };
        imports.wbg.__wbg_readyState_9d0976dcad561aa9 = function(arg0) {
            const ret = arg0.readyState;
            return ret;
        };
        imports.wbg.__wbg_require_60cc747a6bc5215a = function() { return handleError(function () {
            const ret = module.require;
            return ret;
        }, arguments) };
        imports.wbg.__wbg_resolve_fd5bfbaa4ce36e1e = function(arg0) {
            const ret = Promise.resolve(arg0);
            return ret;
        };
        imports.wbg.__wbg_result_084f962aedb54250 = function() { return handleError(function (arg0) {
            const ret = arg0.result;
            return ret;
        }, arguments) };
        imports.wbg.__wbg_send_ea59e150ab5ebe08 = function() { return handleError(function (arg0, arg1, arg2) {
            arg0.send(getArrayU8FromWasm0(arg1, arg2));
        }, arguments) };
        imports.wbg.__wbg_setInterval_50126577e843eccd = function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.setInterval(arg1, arg2, ...arg3);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_setInterval_a344b5bccdd6075a = function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.setInterval(arg1, arg2, ...arg3);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_setInterval_ed3b5e3c3ebb8a6d = function() { return handleError(function (arg0, arg1) {
            const ret = setInterval(arg0, arg1);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_setTimeout_db2dbaeefb6f39c7 = function() { return handleError(function (arg0, arg1) {
            const ret = setTimeout(arg0, arg1);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_setTimeout_eefe7f4c234b0c6b = function() { return handleError(function (arg0, arg1) {
            const ret = setTimeout(arg0, arg1);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_set_3f1d0b984ed272ed = function(arg0, arg1, arg2) {
            arg0[arg1] = arg2;
        };
        imports.wbg.__wbg_set_7df433eea03a5c14 = function(arg0, arg1, arg2) {
            arg0[arg1 >>> 0] = arg2;
        };
        imports.wbg.__wbg_set_auto_increment_e74eecac24052e96 = function(arg0, arg1) {
            arg0.autoIncrement = arg1 !== 0;
        };
        imports.wbg.__wbg_set_binaryType_73e8c75df97825f8 = function(arg0, arg1) {
            arg0.binaryType = __wbindgen_enum_BinaryType[arg1];
        };
        imports.wbg.__wbg_set_key_path_89e32059ab7dfaca = function(arg0, arg1) {
            arg0.keyPath = arg1;
        };
        imports.wbg.__wbg_set_multi_entry_0b85da37f62042d7 = function(arg0, arg1) {
            arg0.multiEntry = arg1 !== 0;
        };
        imports.wbg.__wbg_set_name_b813014dffd89144 = function(arg0, arg1, arg2) {
            arg0.name = getStringFromWasm0(arg1, arg2);
        };
        imports.wbg.__wbg_set_onabort_e3f60791db69f136 = function(arg0, arg1) {
            arg0.onabort = arg1;
        };
        imports.wbg.__wbg_set_onclose_032729b3d7ed7a9e = function(arg0, arg1) {
            arg0.onclose = arg1;
        };
        imports.wbg.__wbg_set_oncomplete_e4a04a9244826e8b = function(arg0, arg1) {
            arg0.oncomplete = arg1;
        };
        imports.wbg.__wbg_set_onerror_08fecec3bdc9d24d = function(arg0, arg1) {
            arg0.onerror = arg1;
        };
        imports.wbg.__wbg_set_onerror_7819daa6af176ddb = function(arg0, arg1) {
            arg0.onerror = arg1;
        };
        imports.wbg.__wbg_set_onerror_e6509e1998f7da91 = function(arg0, arg1) {
            arg0.onerror = arg1;
        };
        imports.wbg.__wbg_set_onmessage_71321d0bed69856c = function(arg0, arg1) {
            arg0.onmessage = arg1;
        };
        imports.wbg.__wbg_set_onopen_6d4abedb27ba5656 = function(arg0, arg1) {
            arg0.onopen = arg1;
        };
        imports.wbg.__wbg_set_onsuccess_94332a00452de699 = function(arg0, arg1) {
            arg0.onsuccess = arg1;
        };
        imports.wbg.__wbg_set_onupgradeneeded_3dc6e233a6d13fe2 = function(arg0, arg1) {
            arg0.onupgradeneeded = arg1;
        };
        imports.wbg.__wbg_set_onversionchange_dc2c7cfa4b978f80 = function(arg0, arg1) {
            arg0.onversionchange = arg1;
        };
        imports.wbg.__wbg_set_unique_3dd7b4ef717ec230 = function(arg0, arg1) {
            arg0.unique = arg1 !== 0;
        };
        imports.wbg.__wbg_static_accessor_GLOBAL_769e6b65d6557335 = function() {
            const ret = typeof global === 'undefined' ? null : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        };
        imports.wbg.__wbg_static_accessor_GLOBAL_THIS_60cf02db4de8e1c1 = function() {
            const ret = typeof globalThis === 'undefined' ? null : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        };
        imports.wbg.__wbg_static_accessor_SELF_08f5a74c69739274 = function() {
            const ret = typeof self === 'undefined' ? null : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        };
        imports.wbg.__wbg_static_accessor_WINDOW_a8924b26aa92d024 = function() {
            const ret = typeof window === 'undefined' ? null : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        };
        imports.wbg.__wbg_subarray_845f2f5bce7d061a = function(arg0, arg1, arg2) {
            const ret = arg0.subarray(arg1 >>> 0, arg2 >>> 0);
            return ret;
        };
        imports.wbg.__wbg_target_0e3e05a6263c37a0 = function(arg0) {
            const ret = arg0.target;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        };
        imports.wbg.__wbg_then_4f95312d68691235 = function(arg0, arg1) {
            const ret = arg0.then(arg1);
            return ret;
        };
        imports.wbg.__wbg_toString_f07112df359c997f = function(arg0) {
            const ret = arg0.toString();
            return ret;
        };
        imports.wbg.__wbg_transaction_257422def49a0094 = function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.transaction(arg1, __wbindgen_enum_IdbTransactionMode[arg2]);
            return ret;
        }, arguments) };
        imports.wbg.__wbg_transaction_edb5bc8f37fa6aec = function(arg0) {
            const ret = arg0.transaction;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        };
        imports.wbg.__wbg_unique_7be9efa769c9d322 = function(arg0) {
            const ret = arg0.unique;
            return ret;
        };
        imports.wbg.__wbg_value_57b7b035e117f7ee = function(arg0) {
            const ret = arg0.value;
            return ret;
        };
        imports.wbg.__wbg_versions_c01dfd4722a88165 = function(arg0) {
            const ret = arg0.versions;
            return ret;
        };
        imports.wbg.__wbg_warn_165ef4f6bcfc05e7 = function(arg0, arg1, arg2, arg3) {
            console.warn(arg0, arg1, arg2, arg3);
        };
        imports.wbg.__wbg_warn_6e567d0d926ff881 = function(arg0) {
            console.warn(arg0);
        };
        imports.wbg.__wbindgen_cast_135ac783099bd09a = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 1727, function: Function { arguments: [NamedExternref("CloseEvent")], shim_idx: 1728, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h549dbb989aa1221c, wasm_bindgen__convert__closures_____invoke__h5114e2042289f3b7);
            return ret;
        };
        imports.wbg.__wbindgen_cast_2241b6af4c4b2941 = function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        };
        imports.wbg.__wbindgen_cast_2e770504477d686b = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 1727, function: Function { arguments: [NamedExternref("Event")], shim_idx: 1728, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h549dbb989aa1221c, wasm_bindgen__convert__closures_____invoke__h5114e2042289f3b7);
            return ret;
        };
        imports.wbg.__wbindgen_cast_3b46a355d7c3b2dd = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 803, function: Function { arguments: [NamedExternref("IDBVersionChangeEvent")], shim_idx: 469, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h089a48edd4544945, wasm_bindgen__convert__closures_____invoke__h85b61fe9388db326);
            return ret;
        };
        imports.wbg.__wbindgen_cast_413eea33a2f37eea = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 2251, function: Function { arguments: [NamedExternref("Event")], shim_idx: 2254, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h1f3d0ec224f7f122, wasm_bindgen__convert__closures_____invoke__h24881d6f604f3723);
            return ret;
        };
        imports.wbg.__wbindgen_cast_4625c577ab2ec9ee = function(arg0) {
            // Cast intrinsic for `U64 -> Externref`.
            const ret = BigInt.asUintN(64, arg0);
            return ret;
        };
        imports.wbg.__wbindgen_cast_80f0cde322c7daff = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 2154, function: Function { arguments: [], shim_idx: 2155, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h5bc8594c267f5810, wasm_bindgen__convert__closures_____invoke__ha473015aa0fe459d);
            return ret;
        };
        imports.wbg.__wbindgen_cast_95916e3480e5f497 = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 803, function: Function { arguments: [NamedExternref("MessageEvent")], shim_idx: 468, ret: Unit, inner_ret: Some(Unit) }, mutable: false }) -> Externref`.
            const ret = makeClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h089a48edd4544945, wasm_bindgen__convert__closures_____invoke__hd263c9398346f2a5);
            return ret;
        };
        imports.wbg.__wbindgen_cast_9ae0607507abb057 = function(arg0) {
            // Cast intrinsic for `I64 -> Externref`.
            const ret = arg0;
            return ret;
        };
        imports.wbg.__wbindgen_cast_9e4a6da9cfb07c5c = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 2181, function: Function { arguments: [], shim_idx: 2182, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h9b850b741cd85470, wasm_bindgen__convert__closures_____invoke__h874d3a12a7b40850);
            return ret;
        };
        imports.wbg.__wbindgen_cast_a0e0345facd90689 = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 1727, function: Function { arguments: [NamedExternref("MessageEvent")], shim_idx: 1728, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__h549dbb989aa1221c, wasm_bindgen__convert__closures_____invoke__h5114e2042289f3b7);
            return ret;
        };
        imports.wbg.__wbindgen_cast_cb9088102bce6b30 = function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U8)) -> NamedExternref("Uint8Array")`.
            const ret = getArrayU8FromWasm0(arg0, arg1);
            return ret;
        };
        imports.wbg.__wbindgen_cast_d6cd19b81560fd6e = function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        };
        imports.wbg.__wbindgen_cast_dfe76698e65409a4 = function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { dtor_idx: 2601, function: Function { arguments: [Externref], shim_idx: 2602, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm.wasm_bindgen__closure__destroy__hd87e5abaaec0f250, wasm_bindgen__convert__closures_____invoke__hfcaf6a60ffcea913);
            return ret;
        };
        imports.wbg.__wbindgen_init_externref_table = function() {
            const table = wasm.__wbindgen_externrefs;
            const offset = table.grow(4);
            table.set(0, undefined);
            table.set(offset + 0, undefined);
            table.set(offset + 1, null);
            table.set(offset + 2, true);
            table.set(offset + 3, false);
        };

        return imports;
    }

    function __wbg_finalize_init(instance, module) {
        wasm = instance.exports;
        __wbg_init.__wbindgen_wasm_module = module;
        cachedDataViewMemory0 = null;
        cachedUint8ArrayMemory0 = null;


        wasm.__wbindgen_start();
        return wasm;
    }

    function initSync(module) {
        if (wasm !== undefined) return wasm;


        if (typeof module !== 'undefined') {
            if (Object.getPrototypeOf(module) === Object.prototype) {
                ({module} = module)
            } else {
                console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
            }
        }

        const imports = __wbg_get_imports();
        if (!(module instanceof WebAssembly.Module)) {
            module = new WebAssembly.Module(module);
        }
        const instance = new WebAssembly.Instance(module, imports);
        return __wbg_finalize_init(instance, module);
    }

    async function __wbg_init(module_or_path) {
        if (wasm !== undefined) return wasm;


        if (typeof module_or_path !== 'undefined') {
            if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
                ({module_or_path} = module_or_path)
            } else {
                console.warn('using deprecated parameters for the initialization function; pass a single object instead')
            }
        }

        if (typeof module_or_path === 'undefined' && typeof script_src !== 'undefined') {
            module_or_path = script_src.replace(/\.js$/, '_bg.wasm');
        }
        const imports = __wbg_get_imports();

        if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
            module_or_path = fetch(module_or_path);
        }

        const { instance, module } = await __wbg_load(await module_or_path, imports);

        return __wbg_finalize_init(instance, module);
    }

    wasm_bindgen = Object.assign(__wbg_init, { initSync }, __exports);
})();
export { wasm_bindgen };