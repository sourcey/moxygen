{#utility}

# Utility

```cpp
class Utility
```

Defined in src/member_kinds.h:5

Utility type with static and private members.

## Upload operations

| Return | Name | Description |
|--------|------|-------------|
| `void` | [`sendChunk`](#sendchunk)  | Call sendChunk. |
| `void` | [`finishUpload`](#finishupload)  | Call finishUpload. |

---

{#sendchunk}

### sendChunk

```cpp
void sendChunk()
```

Call sendChunk.

---

{#finishupload}

### finishUpload

```cpp
void finishUpload()
```

Call finishUpload.

## Download & inspect

| Return | Name | Description |
|--------|------|-------------|
| `void` | [`fetchChunk`](#fetchchunk)  | Call fetchChunk. |

---

{#fetchchunk}

### fetchChunk

```cpp
void fetchChunk()
```

Call fetchChunk.

## Members

| Return | Name | Description |
|--------|------|-------------|
| `void` | [`cancelJob`](#canceljob)  | Call cancelJob. |

---

{#canceljob}

### cancelJob

```cpp
void cancelJob()
```

Call cancelJob.

## Public Methods

| Return | Name | Description |
|--------|------|-------------|
| `auto` | [`modern`](#modern) `virtual` `const` `inline` `nodiscard` `constexpr` `&` `noexcept(noexcept(std::declval<T>()))` `-> int` `requires std::integral<T>` | Modern qualified member. |

---

{#modern}

### modern

`virtual` `const` `inline` `nodiscard` `constexpr` `&` `noexcept(noexcept(std::declval<T>()))` `-> int` `requires std::integral<T>`

```cpp
template<typename T> [[nodiscard]] constexpr virtual inline auto modern() const & noexcept(noexcept(std::declval<T>())) -> int requires std::integral<T>
```

Defined in src/member_kinds.h:9

Modern qualified member.

## Public Static Methods

| Return | Name | Description |
|--------|------|-------------|
| `Utility` | [`create`](#create) `static` | Creates a utility instance. |

---

{#create}

### create

`static`

```cpp
static Utility create(int flags)
```

Defined in src/member_kinds.h:8

Creates a utility instance.

#### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `flags` | `int` | Use READ \| WRITE to enable both. |

#### Return Values

| Value | Description |
|-------|-------------|
| `Combined` | Returns `READ \| WRITE` when both are set. |

#### Exceptions

| Exception | Description |
|-----------|-------------|
| `InvalidFlags` | Thrown for READ \| WRITE if the combination is unsupported. |

## Public Types

| Name | Description |
|------|-------------|
| [`Mode`](#mode)  |  |

---

{#mode}

### Mode

```cpp
enum Mode
```

Defined in src/member_kinds.h:7

| Value | Description |
|-------|-------------|
| `ReadWrite` | Use `READ \| WRITE` together. |
## Private Attributes

| Return | Name | Description |
|--------|------|-------------|
| `int` | [`secret`](#secret)  | Private instance state. |

---

{#secret}

### secret

```cpp
int secret
```

Defined in src/member_kinds.h:12

Private instance state.

## Private Methods

| Return | Name | Description |
|--------|------|-------------|
| `void` | [`hidden`](#hidden)  | Hidden helper method. |

---

{#hidden}

### hidden

```cpp
void hidden()
```

Defined in src/member_kinds.h:11

Hidden helper method.

## Private Static Attributes

| Return | Name | Description |
|--------|------|-------------|
| `int` | [`globalSecret`](#globalsecret) `static` | Private static state. |

---

{#globalsecret}

### globalSecret

`static`

```cpp
int globalSecret
```

Defined in src/member_kinds.h:13

Private static state.

